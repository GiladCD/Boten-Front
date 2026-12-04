package io.openfront.friends;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.net.SocketException;
import java.nio.charset.StandardCharsets;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * The phone host's front door on port 9000, what desktop/src/router.cjs is for
 * the PC host. Friends' phones and PCs connect here.
 *
 * <ul>
 *   <li>Game files (scripts, images, maps) come straight out of the APK, so
 *       the server does not need its own 800 MB copy of them.</li>
 *   <li>/w0/... goes to the game worker on 3001 (prefix stripped), and
 *       /api/create_game to the worker too.</li>
 *   <li>Everything else (the page itself, /api, /lobbies, the lobby
 *       WebSocket) goes to the master on 3000.</li>
 * </ul>
 *
 * A forwarded request is sent with "Connection: close" (except WebSocket
 * upgrades), so one browser connection never carries a later request past
 * this routing. Plain Java, no Android classes: it is tested on a PC.
 */
public final class HostProxy {

    /** Where the game files come from (the APK on a phone, a folder in tests). */
    public interface Assets {
        /** The file at a path like "/_assets/x.js", or null if there is none. */
        InputStream open(String path);
    }

    static final int MASTER_PORT = 3000;
    static final int WORKER_PORT = 3001;
    private static final Pattern WORKER_PATH = Pattern.compile("^/w0(/.*)?$");
    private static final int MAX_HEAD = 64 * 1024;

    private final Assets assets;
    private final Map<String, String> mime;
    private final ExecutorService pool = Executors.newCachedThreadPool();
    private volatile ServerSocket server;

    public HostProxy(Assets assets, Map<String, String> mime) {
        this.assets = assets;
        this.mime = mime;
    }

    /** Starts listening on all interfaces; returns once the port is open. */
    public synchronized void start(int port) throws IOException {
        if (server != null) return;
        ServerSocket s = new ServerSocket();
        s.setReuseAddress(true);
        s.bind(new InetSocketAddress(port));
        server = s;
        Thread accept = new Thread(this::acceptLoop, "host-proxy");
        accept.setDaemon(true);
        accept.start();
    }

    public synchronized void stop() {
        ServerSocket s = server;
        server = null;
        if (s != null) {
            try {
                s.close();
            } catch (IOException ignored) {
                // Closing anyway.
            }
        }
    }

    public boolean isRunning() {
        return server != null;
    }

    private void acceptLoop() {
        ServerSocket s = server;
        while (s != null && !s.isClosed()) {
            try {
                Socket client = s.accept();
                pool.execute(() -> handle(client));
            } catch (IOException e) {
                if (server == null) return; // stopped
            }
        }
    }

    private void handle(Socket client) {
        try (Socket c = client) {
            c.setTcpNoDelay(true);
            InputStream in = c.getInputStream();
            byte[] head = readHead(in);
            if (head == null) return;
            String headText = new String(head, StandardCharsets.ISO_8859_1);
            int lineEnd = headText.indexOf("\r\n");
            String[] requestLine = headText.substring(0, lineEnd).split(" ");
            if (requestLine.length < 3) return;
            String method = requestLine[0];
            String target = requestLine[1];
            String path = target;
            int q = path.indexOf('?');
            if (q >= 0) path = path.substring(0, q);

            if ((method.equals("GET") || method.equals("HEAD")) && isGameFile(path)) {
                InputStream file = assets.open(path);
                if (file != null) {
                    serveFile(c.getOutputStream(), path, file, method.equals("HEAD"));
                    return;
                }
            }
            forward(c, in, headText, lineEnd, method, target, path);
        } catch (IOException ignored) {
            // The other side went away.
        }
    }

    /**
     * Files the APK has: anything with an extension, except the page itself,
     * which the master renders, and the server's JSON manifests.
     */
    private static boolean isGameFile(String path) {
        if (path.startsWith("/_assets/") || path.startsWith("/assets/")) return true;
        if (path.equals("/") || path.endsWith(".html")) return false;
        if (path.startsWith("/api/") || path.startsWith("/w0")) return false;
        int slash = path.lastIndexOf('/');
        return path.indexOf('.', slash) > 0 && !path.contains("..");
    }

    private void serveFile(OutputStream out, String path, InputStream file, boolean headOnly)
            throws IOException {
        try (InputStream f = file) {
            int dot = path.lastIndexOf('.');
            String ext = dot < 0 ? "" : path.substring(dot + 1).toLowerCase(Locale.ROOT);
            String type = mime.getOrDefault(ext, "application/octet-stream");
            boolean hashed = path.startsWith("/_assets/") || path.startsWith("/assets/");
            String head = "HTTP/1.1 200 OK\r\n"
                    + "Content-Type: " + type + "\r\n"
                    + "Cache-Control: " + (hashed ? "public, max-age=31536000, immutable" : "no-cache") + "\r\n"
                    + "Access-Control-Allow-Origin: *\r\n"
                    + "Connection: close\r\n\r\n";
            out.write(head.getBytes(StandardCharsets.ISO_8859_1));
            if (!headOnly) {
                byte[] buf = new byte[64 * 1024];
                int n;
                while ((n = f.read(buf)) > 0) out.write(buf, 0, n);
            }
            out.flush();
        }
    }

    private void forward(Socket client, InputStream clientIn, String headText, int lineEnd,
                         String method, String target, String path) throws IOException {
        int port = MASTER_PORT;
        String newTarget = target;
        Matcher m = WORKER_PATH.matcher(path);
        if (m.matches()) {
            port = WORKER_PORT;
            String rest = m.group(1) == null ? "/" : m.group(1);
            newTarget = rest + target.substring(path.length());
        } else if (path.equals("/api/create_game")) {
            port = WORKER_PORT;
        }

        boolean upgrade = false;
        StringBuilder head = new StringBuilder();
        head.append(method).append(' ').append(newTarget).append(' ')
                .append(headText, headText.lastIndexOf(' ', lineEnd) + 1, lineEnd).append("\r\n");
        String remote = client.getInetAddress().getHostAddress();
        for (String line : headText.substring(lineEnd + 2).split("\r\n")) {
            if (line.isEmpty()) continue;
            String lower = line.toLowerCase(Locale.ROOT);
            if (lower.startsWith("upgrade:")) upgrade = true;
            if (lower.startsWith("connection:") || lower.startsWith("x-real-ip:")
                    || lower.startsWith("x-forwarded-for:") || lower.startsWith("x-forwarded-proto:")) {
                if (lower.startsWith("connection:") && lower.contains("upgrade")) {
                    head.append(line).append("\r\n");
                }
                continue;
            }
            head.append(line).append("\r\n");
        }
        if (!upgrade) head.append("Connection: close\r\n");
        head.append("X-Real-IP: ").append(remote).append("\r\n");
        head.append("X-Forwarded-For: ").append(remote).append("\r\n");
        head.append("X-Forwarded-Proto: http\r\n\r\n");

        try (Socket backend = new Socket("127.0.0.1", port)) {
            backend.setTcpNoDelay(true);
            OutputStream toBackend = backend.getOutputStream();
            toBackend.write(head.toString().getBytes(StandardCharsets.ISO_8859_1));
            toBackend.flush();
            Thread up = new Thread(() -> pipe(clientIn, toBackend, backend), "proxy-up");
            up.setDaemon(true);
            up.start();
            pipe(backend.getInputStream(), client.getOutputStream(), client);
        } catch (IOException e) {
            String body = "The game server on this phone is not answering.";
            client.getOutputStream().write(("HTTP/1.1 502 Bad Gateway\r\nContent-Type: text/plain\r\n"
                    + "Connection: close\r\n\r\n" + body).getBytes(StandardCharsets.UTF_8));
        }
    }

    /** Copies until either side closes, then shuts the other down. */
    private static void pipe(InputStream from, OutputStream to, Socket toSocket) {
        byte[] buf = new byte[32 * 1024];
        try {
            int n;
            while ((n = from.read(buf)) > 0) {
                to.write(buf, 0, n);
                to.flush();
            }
        } catch (IOException ignored) {
            // Closed.
        } finally {
            try {
                toSocket.shutdownOutput();
            } catch (IOException | UnsupportedOperationException ignored) {
                // Already gone.
            }
        }
    }

    /** The request head up to and including the blank line, or null. */
    private static byte[] readHead(InputStream in) throws IOException {
        ByteArrayOutputStream head = new ByteArrayOutputStream();
        int state = 0;
        while (head.size() < MAX_HEAD) {
            int b;
            try {
                b = in.read();
            } catch (SocketException e) {
                return null;
            }
            if (b < 0) return null;
            head.write(b);
            if ((state == 0 || state == 2) && b == '\r') state++;
            else if (state == 1 && b == '\n') state = 2;
            else if (state == 3 && b == '\n') return head.toByteArray();
            else state = b == '\r' ? 1 : 0;
        }
        return null;
    }
}
