package com.nkseduorbit.student;

import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.Locale;
import java.util.Set;

/**
 * 🔊 The teacher's voice check (owner 2026-12-07): before the notes teacher speaks, the app asks the phone
 *   • is Google's voice app on the phone (com.google.android.tts)?
 *   • is it the phone's chosen voice engine (the app speaks with the chosen engine)?
 *   • is the Marathi (or English India) voice downloaded on the phone (works without internet)?
 * and gives one button for each missing part: Play Store page · the phone's Text-to-speech settings ·
 * Google's "Install voice data" page. The family does it from the app — no phone call needed.
 */
@CapacitorPlugin(name = "VoiceCheck")
public class VoiceCheckPlugin extends Plugin {
  static final String G = "com.google.android.tts";

  @PluginMethod
  public void status(PluginCall call) {
    final String lang = call.getString("lang", "mr-IN");
    final Context ctx = getContext();
    final JSObject o = new JSObject();
    boolean hasG = false;
    try { ctx.getPackageManager().getPackageInfo(G, 0); hasG = true; } catch (Exception e) { /* not on the phone */ }
    o.put("google", hasG);
    final TextToSpeech[] h = new TextToSpeech[1];
    try {
      h[0] = new TextToSpeech(ctx, st -> {
        try {
          o.put("engine", h[0].getDefaultEngine());
          if (o.getBoolean("google", false)) {
            // ask Google's engine itself about the language (whatever the phone's chosen engine is)
            final TextToSpeech[] g = new TextToSpeech[1];
            g[0] = new TextToSpeech(ctx, st2 -> {
              try {
                Locale loc = Locale.forLanguageTag(lang);
                o.put("available", g[0].isLanguageAvailable(loc) >= TextToSpeech.LANG_AVAILABLE);
                boolean inst = false;
                Set<Voice> vs = g[0].getVoices();
                if (vs != null) for (Voice v : vs) {
                  // English medium: English (India) itself, not any English voice; Marathi: any Marathi voice
                  if (v.getLocale() == null || !v.getLocale().getLanguage().equals(loc.getLanguage())) continue;
                  if (!loc.getCountry().isEmpty() && !"mr".equals(loc.getLanguage()) && !loc.getCountry().equals(v.getLocale().getCountry())) continue;
                  Set<String> f = v.getFeatures();
                  if (!v.isNetworkConnectionRequired() && (f == null || !f.contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED))) inst = true;
                }
                o.put("installed", inst);
              } catch (Exception e) { o.put("error", String.valueOf(e)); }
              try { g[0].shutdown(); } catch (Exception e) { /* gone */ }
              call.resolve(o);
            }, G);
          } else { o.put("available", false); o.put("installed", false); call.resolve(o); }
        } catch (Exception e) { o.put("error", String.valueOf(e)); call.resolve(o); }
        try { h[0].shutdown(); } catch (Exception e) { /* gone */ }
      });
    } catch (Exception e) { o.put("error", String.valueOf(e)); call.resolve(o); }
  }

  @PluginMethod
  public void openInstall(PluginCall call) { Intent i = new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA); i.setPackage(G); open(i, call); }

  @PluginMethod
  public void openSettings(PluginCall call) { open(new Intent("com.android.settings.TTS_SETTINGS"), call); }

  @PluginMethod
  public void openStore(PluginCall call) {
    Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + G));
    try { open(i, null); call.resolve(); } catch (Exception e) { open(new Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=" + G)), call); }
  }

  private void open(Intent i, PluginCall call) {
    i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
    try { getContext().startActivity(i); if (call != null) call.resolve(); }
    catch (Exception e) { if (call != null) call.reject("cannot open"); else throw e; }
  }
}
