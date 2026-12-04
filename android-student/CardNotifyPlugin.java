package com.nkseduorbit.student;

import android.app.AlarmManager;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import android.util.Base64;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;

/**
 * 🔔 Local notifications with a picture card (owner 2026-12-04): the phone itself rings — no server, works when the
 * server sleeps. The web side draws the card (e.g. the Test Series offer with today's price) on a canvas and passes
 * it as a PNG; it is kept in the app's files and shown with BigPictureStyle by CardNotifyReceiver at the time.
 * Inexact alarm (setAndAllowWhileIdle): no special permission, a few minutes late at most.
 * A tap opens the app; the chosen action ("buy" / "test" / "open") is read once with takeAction().
 */
@CapacitorPlugin(name = "CardNotify")
public class CardNotifyPlugin extends Plugin {
  static final String PREFS = "card_notify";
  static String pendingAction = null;

  @Override
  public void load() {
    readIntent(getActivity() != null ? getActivity().getIntent() : null);
  }

  @Override
  protected void handleOnNewIntent(Intent intent) {
    super.handleOnNewIntent(intent);
    if (readIntent(intent)) {
      JSObject o = new JSObject();
      o.put("action", pendingAction);
      notifyListeners("action", o);
    }
  }

  private boolean readIntent(Intent intent) {
    // a check from the computer (adb … --ez cn_show_now true): show the waiting card now (it is shown anyway at its time)
    if (intent != null && intent.getBooleanExtra("cn_show_now", false)) {
      intent.removeExtra("cn_show_now");
      Intent i = new Intent(getContext(), CardNotifyReceiver.class);
      i.putExtra("id", 1);
      getContext().sendBroadcast(i);
    }
    if (intent == null || !intent.hasExtra("cn_action")) return false;
    pendingAction = intent.getStringExtra("cn_action");
    intent.removeExtra("cn_action");
    return true;
  }

  @PluginMethod
  public void schedule(PluginCall call) {
    try {
      Context ctx = getContext();
      int id = call.getInt("id", 1);
      long at = call.getLong("at", System.currentTimeMillis() + 1000);
      String img = call.getString("image", "");
      if (img != null && img.length() > 0) {
        String b64 = img.contains(",") ? img.substring(img.indexOf(',') + 1) : img;
        byte[] bytes = Base64.decode(b64, Base64.DEFAULT);
        try (FileOutputStream f = new FileOutputStream(new File(ctx.getFilesDir(), "cardnotify_" + id + ".png"))) { f.write(bytes); }
      } else {
        new File(ctx.getFilesDir(), "cardnotify_" + id + ".png").delete();
      }
      SharedPreferences.Editor e = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit();
      e.putString(id + ".title", call.getString("title", ""));
      e.putString(id + ".body", call.getString("body", ""));
      e.putString(id + ".action", call.getString("action", "open"));
      e.putString(id + ".actionLabel", call.getString("actionLabel", ""));
      e.apply();
      AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
      PendingIntent pi = alarmIntent(ctx, id);
      if (Build.VERSION.SDK_INT >= 23) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
      else am.set(AlarmManager.RTC_WAKEUP, at, pi);
      JSObject o = new JSObject();
      o.put("id", id);
      o.put("at", at);
      call.resolve(o);
    } catch (Exception ex) {
      call.reject("schedule failed: " + ex.getMessage());
    }
  }

  @PluginMethod
  public void cancel(PluginCall call) {
    Context ctx = getContext();
    int id = call.getInt("id", 1);
    AlarmManager am = (AlarmManager) ctx.getSystemService(Context.ALARM_SERVICE);
    am.cancel(alarmIntent(ctx, id));
    ((NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE)).cancel(7000 + id);
    call.resolve();
  }

  // the action of the notification the app was opened from (once)
  @PluginMethod
  public void takeAction(PluginCall call) {
    JSObject o = new JSObject();
    o.put("action", pendingAction == null ? "" : pendingAction);
    pendingAction = null;
    call.resolve(o);
  }

  @PluginMethod
  public void enabled(PluginCall call) {
    JSObject o = new JSObject();
    NotificationManager nm = (NotificationManager) getContext().getSystemService(Context.NOTIFICATION_SERVICE);
    o.put("enabled", Build.VERSION.SDK_INT < 24 || nm.areNotificationsEnabled());
    call.resolve(o);
  }

  static PendingIntent alarmIntent(Context ctx, int id) {
    Intent i = new Intent(ctx, CardNotifyReceiver.class);
    i.putExtra("id", id);
    i.setAction("com.nkseduorbit.student.CARD_NOTIFY_" + id);
    return PendingIntent.getBroadcast(ctx, id, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
  }
}
