package io.openfront.friends;

import android.content.Context;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.res.AssetManager;
import android.os.Build;
import android.util.Log;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.nio.charset.StandardCharsets;

/**
 * Runs the game server (the single-process host bundle in assets/host) on
 * the embedded Node.js. Node can be started only once per app process, so
 * once it is up it stays up until the app is closed; "stop hosting" only
 * closes the front door (HostProxy).
 */
final class NodeRunner {

    enum State { IDLE, STARTING, READY, FAILED }

    private static final String TAG = "BotenHost";
    private static volatile State state = State.IDLE;
    private static volatile String message = "";
    private static File logFile;

    private NodeRunner() {}

    private static native int startNode(String[] args, String[] env, String logPath);

    static State state() {
        return state;
    }

    static String message() {
        return message;
    }

    /** Starts the server once; later calls do nothing. */
    static synchronized void start(Context context) {
        if (state != State.IDLE) return;
        state = State.STARTING;
        message = "Unpacking the game server…";
        Context app = context.getApplicationContext();
        Thread node = new Thread(null, () -> run(app), "node", 8 * 1024 * 1024);
        node.setDaemon(true);
        node.start();
        Thread watch = new Thread(NodeRunner::waitUntilReady, "node-watch");
        watch.setDaemon(true);
        watch.start();
    }

    private static void run(Context app) {
        try {
            File dir = new File(app.getFilesDir(), "host");
            unpack(app, dir);
            logFile = new File(dir, "server.log");
            message = "Starting the game server…";
            System.loadLibrary("node");
            System.loadLibrary("nodebridge");
            String entry = new File(dir, "build/server/Host.mjs").getAbsolutePath();
            String[] env = {
                "SINGLE_PROCESS_HOST=1",
                "GAME_ENV=dev",
                "NO_PUBLIC_LOBBIES=1",
                "DOMAIN=localhost",
                "GIT_COMMIT=FRIENDS",
                "TURNSTILE_SITE_KEY=1x00000000000000000000AA",
                "API_KEY=WARNING_DEV_API_KEY_DO_NOT_USE_IN_PRODUCTION",
                "ADMIN_BOT_API_KEY=WARNING_DEV_ADMIN_BOT_KEY_DO_NOT_USE_IN_PRODUCTION",
                "HOME=" + dir.getAbsolutePath(),
                "TMPDIR=" + app.getCacheDir().getAbsolutePath(),
            };
            int code = startNode(new String[] {"node", entry}, env, logFile.getAbsolutePath());
            fail("The game server stopped (code " + code + "). " + logTail());
        } catch (Throwable t) {
            Log.e(TAG, "host failed", t);
            fail("The game server could not start: " + t.getMessage() + " " + logTail());
        }
    }

    private static void fail(String why) {
        message = why;
        state = State.FAILED;
    }

    /** Ready once both the master (3000) and the worker (3001) answer. */
    private static void waitUntilReady() {
        long deadline = System.currentTimeMillis() + 120_000;
        while (state == State.STARTING) {
            if (accepting(HostProxy.MASTER_PORT) && accepting(HostProxy.WORKER_PORT)) {
                message = "";
                state = State.READY;
                return;
            }
            if (System.currentTimeMillis() > deadline) {
                fail("The game server took too long to start. " + logTail());
                return;
            }
            try {
                Thread.sleep(400);
            } catch (InterruptedException e) {
                return;
            }
        }
    }

    private static boolean accepting(int port) {
        try (Socket s = new Socket()) {
            s.connect(new InetSocketAddress("127.0.0.1", port), 300);
            return true;
        } catch (IOException e) {
            return false;
        }
    }

    /** The last lines of the server's log, for an error message. */
    static String logTail() {
        File f = logFile;
        if (f == null || !f.isFile()) return "";
        try (InputStream in = new FileInputStream(f)) {
            long skip = Math.max(0, f.length() - 1500);
            if (skip > 0 && in.skip(skip) < skip) return "";
            byte[] buf = new byte[1500];
            int n = in.read(buf);
            return n > 0 ? "\n\n" + new String(buf, 0, n, StandardCharsets.UTF_8) : "";
        } catch (IOException e) {
            return "";
        }
    }

    /** Copies assets/host to files/host once per app version. */
    private static void unpack(Context app, File dir) throws IOException {
        File stamp = new File(dir, ".version");
        String version = versionOf(app);
        if (stamp.isFile() && version.equals(read(stamp))) return;
        deleteTree(dir);
        copyAssets(app.getAssets(), "host", dir);
        try (OutputStream out = new FileOutputStream(stamp)) {
            out.write(version.getBytes(StandardCharsets.UTF_8));
        }
    }

    @SuppressWarnings("deprecation")
    private static String versionOf(Context app) {
        try {
            PackageInfo info = app.getPackageManager().getPackageInfo(app.getPackageName(), 0);
            long code = Build.VERSION.SDK_INT >= 28 ? info.getLongVersionCode() : info.versionCode;
            return code + "/" + info.lastUpdateTime;
        } catch (PackageManager.NameNotFoundException e) {
            return "unknown";
        }
    }

    private static void copyAssets(AssetManager assets, String path, File to) throws IOException {
        String[] children = assets.list(path);
        if (children != null && children.length > 0) {
            if (!to.isDirectory() && !to.mkdirs()) throw new IOException("cannot create " + to);
            for (String child : children) {
                copyAssets(assets, path + "/" + child, new File(to, child));
            }
            return;
        }
        try (InputStream in = assets.open(path); OutputStream out = new FileOutputStream(to)) {
            byte[] buf = new byte[64 * 1024];
            int n;
            while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
        }
    }

    private static String read(File f) {
        try (InputStream in = new FileInputStream(f)) {
            byte[] buf = new byte[256];
            int n = in.read(buf);
            return n > 0 ? new String(buf, 0, n, StandardCharsets.UTF_8) : "";
        } catch (IOException e) {
            return "";
        }
    }

    private static void deleteTree(File f) {
        File[] children = f.listFiles();
        if (children != null) {
            for (File c : children) deleteTree(c);
        }
        //noinspection ResultOfMethodCallIgnored
        f.delete();
    }
}
