package io.openfront.friends;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * Boten Front for Android: a full-screen browser for one thing, the
 * game served by a friend's PC (the desktop app's "Host"). It opens on a
 * small launcher page (assets/launcher.html) where you type the host's
 * address; the game itself is the same web page the desktop app shows.
 *
 * Solo needs no PC: the built game is packed in the APK (assets/game/) and
 * served from SOLO_ORIGIN, a private https address only this app answers,
 * so the page gets a secure context exactly as on a real website. OpenFront
 * runs single-player games in the page itself; nothing else is needed.
 *
 * Host runs the game server on this phone (HostService) for friends on the
 * same Wi-Fi or this phone's hotspot; the host plays at 127.0.0.1:9000.
 */
public class MainActivity extends Activity {

    private static final String LAUNCHER = "file:///android_asset/launcher.html";
    /** Reserved for apps' own content: never a real site. */
    static final String SOLO_HOST = "appassets.androidplatform.net";
    static final String SOLO_ORIGIN = "https://" + SOLO_HOST + "/";

    static final Map<String, String> MIME = new HashMap<>();
    static {
        MIME.put("html", "text/html");
        MIME.put("js", "text/javascript");
        MIME.put("mjs", "text/javascript");
        MIME.put("css", "text/css");
        MIME.put("json", "application/json");
        MIME.put("svg", "image/svg+xml");
        MIME.put("png", "image/png");
        MIME.put("jpg", "image/jpeg");
        MIME.put("jpeg", "image/jpeg");
        MIME.put("webp", "image/webp");
        MIME.put("gif", "image/gif");
        MIME.put("ico", "image/x-icon");
        MIME.put("mp3", "audio/mpeg");
        MIME.put("ogg", "audio/ogg");
        MIME.put("wav", "audio/wav");
        MIME.put("woff", "font/woff");
        MIME.put("woff2", "font/woff2");
        MIME.put("ttf", "font/ttf");
        MIME.put("wasm", "application/wasm");
        MIME.put("txt", "text/plain");
        MIME.put("md", "text/markdown");
        MIME.put("xml", "application/xml");
    }

    private WebView web;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#0b1220"));
        setContentView(web);
        hideSystemBars();

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        // The game keeps settings and the launcher keeps the address here.
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);

        // Lets you inspect the game from desktop Chrome (chrome://inspect)
        // with the phone plugged in, if something misbehaves.
        WebView.setWebContentsDebuggingEnabled(true);

        web.setWebViewClient(new GameClient());
        web.addJavascriptInterface(new HostBridge(), "BotenHost");

        if (savedInstanceState != null) {
            web.restoreState(savedInstanceState);
        } else {
            web.loadUrl(LAUNCHER);
        }
    }

    /** Keeps the game in the app; anything else opens in the browser. */
    private final class GameClient extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            if (!SOLO_HOST.equals(url.getHost())) return null;
            return serveGameFile(url.getPath());
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            String current = view.getUrl();
            String scheme = url.getScheme();
            if ("file".equals(scheme)) return false;
            if (SOLO_HOST.equals(url.getHost())) return false;
            Uri here = current == null ? null : Uri.parse(current);
            boolean sameHost = here != null
                    && url.getHost() != null
                    && url.getHost().equals(here.getHost());
            // Leaving the launcher for the host, or moving around the host.
            boolean fromLauncher = here != null && "file".equals(here.getScheme());
            if (("http".equals(scheme) || "https".equals(scheme)) && (sameHost || fromLauncher)) {
                return false;
            }
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, url));
            } catch (ActivityNotFoundException ignored) {
                // Nothing on the phone can open it: stay put.
            }
            return true;
        }

        @Override
        public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
            // Only a failed page load matters, not a missing image or icon.
            if (!request.isForMainFrame()) return;
            String why = String.valueOf(error.getDescription());
            view.loadUrl(LAUNCHER + "?error=" + Uri.encode(why)
                    + "&host=" + Uri.encode(request.getUrl().toString()));
        }
    }

    /**
     * A file of the packed game, or a 404 for anything else (the server's
     * multiplayer endpoints, which solo doesn't use).
     */
    private WebResourceResponse serveGameFile(String path) {
        if (path == null || path.isEmpty() || path.equals("/")) path = "/index.html";
        String asset = "game" + path;
        int dot = path.lastIndexOf('.');
        String ext = dot < 0 ? "" : path.substring(dot + 1).toLowerCase();
        String mime = MIME.containsKey(ext) ? MIME.get(ext) : "application/octet-stream";
        Map<String, String> headers = new HashMap<>();
        headers.put("Access-Control-Allow-Origin", "*");
        headers.put("Cache-Control", "no-cache");
        try {
            InputStream in = getAssets().open(asset);
            String charset = mime.startsWith("text/") || mime.endsWith("json")
                    || mime.endsWith("javascript") || mime.endsWith("svg+xml") ? "utf-8" : null;
            return new WebResourceResponse(mime, charset, 200, "OK", headers, in);
        } catch (IOException missing) {
            String body = path.equals("/index.html")
                    ? "<h2 style='font-family:sans-serif'>This build has no solo game packed in.</h2>"
                    : "not found";
            return new WebResourceResponse("text/html", "utf-8", 404, "Not Found", headers,
                    new ByteArrayInputStream(body.getBytes(StandardCharsets.UTF_8)));
        }
    }

    /**
     * What the launcher page calls (window.BotenHost) to host from this
     * phone. It only starts and stops hosting and reports how it is going.
     */
    private final class HostBridge {
        @JavascriptInterface
        public void start() {
            runOnUiThread(() -> {
                if (Build.VERSION.SDK_INT >= 33
                        && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)
                        != PackageManager.PERMISSION_GRANTED) {
                    // For the "Hosting" notification; hosting works either way.
                    requestPermissions(new String[] {Manifest.permission.POST_NOTIFICATIONS}, 1);
                }
                HostService.start(MainActivity.this);
            });
        }

        @JavascriptInterface
        public void stop() {
            runOnUiThread(() -> HostService.stop(MainActivity.this));
        }

        /** {"state": idle|starting|ready|failed, "hosting", "message", "addresses"} */
        @JavascriptInterface
        public String status() {
            try {
                JSONObject o = new JSONObject();
                NodeRunner.State st = NodeRunner.state();
                String proxyError = HostService.proxyError();
                String state = st.name().toLowerCase(Locale.ROOT);
                String message = NodeRunner.message();
                if (!proxyError.isEmpty()) {
                    state = "failed";
                    message = proxyError;
                }
                o.put("state", state);
                o.put("hosting", HostService.isHosting());
                o.put("message", message);
                o.put("addresses", new JSONArray(HostService.addresses()));
                return o.toString();
            } catch (JSONException e) {
                return "{\"state\":\"failed\",\"message\":\"\"}";
            }
        }
    }

    /** Full screen: status and navigation bars hide until swiped in. */
    @SuppressWarnings("deprecation")
    private void hideSystemBars() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            getWindow().setDecorFitsSystemWindows(false);
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.systemBars());
                c.setSystemBarsBehavior(
                        WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            getWindow().getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                            | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideSystemBars();
    }

    /** Back steps back through the game's pages, then to the launcher. */
    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        if (web.canGoBack()) {
            web.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        web.saveState(outState);
    }

    @Override
    protected void onPause() {
        super.onPause();
        web.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onDestroy() {
        web.destroy();
        super.onDestroy();
    }
}
