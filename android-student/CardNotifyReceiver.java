package com.nkseduorbit.student;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import java.io.File;

/** Shows the card notification CardNotifyPlugin scheduled (picture from the app's files). */
public class CardNotifyReceiver extends BroadcastReceiver {
  static final String CHANNEL = "study_cards";

  @Override
  public void onReceive(Context ctx, Intent intent) {
    try {
      int id = intent.getIntExtra("id", 1);
      SharedPreferences p = ctx.getSharedPreferences(CardNotifyPlugin.PREFS, Context.MODE_PRIVATE);
      String title = p.getString(id + ".title", ""), body = p.getString(id + ".body", "");
      String action = p.getString(id + ".action", "open"), label = p.getString(id + ".actionLabel", "");
      if (title.isEmpty() && body.isEmpty()) return;
      NotificationManager nm = (NotificationManager) ctx.getSystemService(Context.NOTIFICATION_SERVICE);
      if (Build.VERSION.SDK_INT >= 26 && nm.getNotificationChannel(CHANNEL) == null) {
        nm.createNotificationChannel(new NotificationChannel(CHANNEL, "अभ्यास", NotificationManager.IMPORTANCE_DEFAULT));
      }
      NotificationCompat.Builder b = new NotificationCompat.Builder(ctx, CHANNEL)
        .setSmallIcon(ctx.getApplicationInfo().icon)
        .setContentTitle(title)
        .setContentText(body)
        .setAutoCancel(true)
        .setContentIntent(open(ctx, id, "open"));
      File f = new File(ctx.getFilesDir(), "cardnotify_" + id + ".png");
      Bitmap bmp = f.exists() ? BitmapFactory.decodeFile(f.getAbsolutePath()) : null;
      if (bmp != null) b.setStyle(new NotificationCompat.BigPictureStyle().bigPicture(bmp).setSummaryText(body)).setLargeIcon(bmp);
      else b.setStyle(new NotificationCompat.BigTextStyle().bigText(body));
      if (!label.isEmpty()) b.addAction(0, label, open(ctx, id + 100, action));
      nm.notify(7000 + id, b.build());
    } catch (Exception ignored) { /* never crash the app's process */ }
  }

  static PendingIntent open(Context ctx, int req, String action) {
    Intent i = new Intent(ctx, MainActivity.class);
    i.putExtra("cn_action", action);
    i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
    return PendingIntent.getActivity(ctx, 9000 + req, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
  }
}
