package io.openfront.friends;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.net.wifi.WifiManager;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;
import android.util.Log;

import java.io.IOException;
import java.io.InputStream;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.NetworkInterface;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Hosting from this phone: keeps the game server (NodeRunner) and the front
 * door on port 9000 (HostProxy) running while the app is in the background,
 * with a notification saying so. The Wi-Fi and CPU stay awake while hosting,
 * so friends' games don't stall when the screen turns off.
 */
public class HostService extends Service {

    static final int PORT = 9000;
    static final String ACTION_STOP = "io.openfront.friends.STOP_HOSTING";
    private static final String CHANNEL = "hosting";
    private static final int NOTIFICATION_ID = 9000;

    private static volatile HostProxy proxy;
    private static volatile String proxyError = "";
    private WifiManager.WifiLock wifiLock;
    private PowerManager.WakeLock wakeLock;

    static boolean isHosting() {
        HostProxy p = proxy;
        return p != null && p.isRunning();
    }

    static String proxyError() {
        return proxyError;
    }

    static void start(Context context) {
        Intent i = new Intent(context, HostService.class);
        if (Build.VERSION.SDK_INT >= 26) {
            context.startForegroundService(i);
        } else {
            context.startService(i);
        }
    }

    static void stop(Context context) {
        context.startService(new Intent(context, HostService.class).setAction(ACTION_STOP));
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent != null && ACTION_STOP.equals(intent.getAction())) {
            shutDown();
            return START_NOT_STICKY;
        }
        goForeground();
        acquireLocks();
        NodeRunner.start(this);
        startProxy();
        return START_STICKY;
    }

    private synchronized void startProxy() {
        if (isHosting()) return;
        HostProxy p = new HostProxy(this::openGameFile, MainActivity.MIME);
        try {
            p.start(PORT);
            proxy = p;
            proxyError = "";
        } catch (IOException e) {
            Log.e("BotenHost", "port " + PORT, e);
            proxyError = "Port " + PORT + " is busy on this phone (" + e.getMessage() + ").";
        }
    }

    /** A file of the packed game (assets/game), or null. */
    private InputStream openGameFile(String path) {
        if (path.contains("..")) return null;
        try {
            return getAssets().open("game" + path);
        } catch (IOException missing) {
            return null;
        }
    }

    private void shutDown() {
        HostProxy p = proxy;
        proxy = null;
        if (p != null) p.stop();
        releaseLocks();
        if (Build.VERSION.SDK_INT >= 24) {
            stopForeground(STOP_FOREGROUND_REMOVE);
        } else {
            stopForeground(true);
        }
        stopSelf();
    }

    @Override
    public void onDestroy() {
        HostProxy p = proxy;
        proxy = null;
        if (p != null) p.stop();
        releaseLocks();
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @SuppressWarnings("deprecation")
    private void goForeground() {
        NotificationManager nm = getSystemService(NotificationManager.class);
        if (Build.VERSION.SDK_INT >= 26 && nm != null) {
            nm.createNotificationChannel(new NotificationChannel(
                    CHANNEL, "Hosting", NotificationManager.IMPORTANCE_LOW));
        }
        Intent open = new Intent(this, MainActivity.class)
                .setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent tap = PendingIntent.getActivity(this, 0, open,
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        PendingIntent stop = PendingIntent.getService(this, 1,
                new Intent(this, HostService.class).setAction(ACTION_STOP),
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        List<String> addrs = addresses();
        String text = addrs.isEmpty()
                ? "Friends join at this phone's Wi-Fi address"
                : "Friends join at " + addrs.get(0);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26
                ? new Notification.Builder(this, CHANNEL)
                : new Notification.Builder(this);
        Notification n = b.setContentTitle("Hosting Boten Front")
                .setContentText(text)
                .setSmallIcon(android.R.drawable.stat_sys_upload_done)
                .setContentIntent(tap)
                .setOngoing(true)
                .addAction(new Notification.Action.Builder(null, "Stop hosting", stop).build())
                .build();
        if (Build.VERSION.SDK_INT >= 34) {
            startForeground(NOTIFICATION_ID, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
        } else {
            startForeground(NOTIFICATION_ID, n);
        }
    }

    @SuppressWarnings("deprecation")
    private void acquireLocks() {
        if (wifiLock == null) {
            WifiManager wm = (WifiManager) getApplicationContext().getSystemService(Context.WIFI_SERVICE);
            if (wm != null) {
                wifiLock = wm.createWifiLock(WifiManager.WIFI_MODE_FULL_HIGH_PERF, "BotenHost:wifi");
                wifiLock.acquire();
            }
        }
        if (wakeLock == null) {
            PowerManager pm = getSystemService(PowerManager.class);
            if (pm != null) {
                wakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "BotenHost:cpu");
                wakeLock.acquire();
            }
        }
    }

    private void releaseLocks() {
        if (wifiLock != null && wifiLock.isHeld()) wifiLock.release();
        wifiLock = null;
        if (wakeLock != null && wakeLock.isHeld()) wakeLock.release();
        wakeLock = null;
    }

    /**
     * This phone's local network addresses with the port, Wi-Fi first: what
     * friends type into Join. Includes the hotspot address if the phone is
     * sharing its own hotspot.
     */
    static List<String> addresses() {
        List<String> wifi = new ArrayList<>();
        List<String> other = new ArrayList<>();
        try {
            for (NetworkInterface nif : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                if (!nif.isUp() || nif.isLoopback()) continue;
                for (InetAddress a : Collections.list(nif.getInetAddresses())) {
                    if (!(a instanceof Inet4Address) || !a.isSiteLocalAddress()) continue;
                    String addr = a.getHostAddress() + ":" + PORT;
                    String name = nif.getName();
                    if (name.startsWith("wlan") || name.startsWith("ap") || name.startsWith("swlan")) {
                        wifi.add(addr);
                    } else {
                        other.add(addr);
                    }
                }
            }
        } catch (Exception ignored) {
            // No network list: show none.
        }
        wifi.addAll(other);
        return wifi;
    }
}
