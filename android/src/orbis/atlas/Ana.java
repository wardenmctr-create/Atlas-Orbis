package orbis.atlas;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.*;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

/** Oyunu paketin içindeki dosyalardan açan tek ekran. Dosyalar sanal bir https adresinden sunulur; internet gerekmez. */
public class Ana extends Activity {
  static final String KONAK = "oyun.atlasorbis.invalid";
  private WebView w;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    w = new WebView(this);
    w.setBackgroundColor(0xFF0F3A44);
    w.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
    WebSettings a = w.getSettings();
    a.setJavaScriptEnabled(true);
    a.setDomStorageEnabled(true);
    a.setAllowFileAccess(false);
    a.setAllowContentAccess(false);
    a.setTextZoom(100);
    w.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
        Uri u = r.getUrl();
        if (!KONAK.equals(u.getHost())) return null;
        String y = u.getPath() == null || u.getPath().equals("/") ? "index.html" : u.getPath().substring(1);
        Map<String, String> k = new HashMap<>();
        k.put("Cache-Control", "no-cache");
        try { return new WebResourceResponse(tur(y), y.endsWith(".webp") || y.endsWith(".woff2") ? null : "utf-8", 200, "OK", k, getAssets().open("oyun/" + y)); }
        catch (IOException e) { return new WebResourceResponse("text/plain", "utf-8", 404, "Yok", k, new java.io.ByteArrayInputStream(new byte[0])); }
      }
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        if (KONAK.equals(r.getUrl().getHost())) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (Exception e) { /* açacak uygulama yok */ }
        return true;
      }
      @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { recreate(); return true; }
    });
    setContentView(w);
    w.loadUrl("https://" + KONAK + "/");
  }

  static String tur(String y) {
    if (y.endsWith(".html")) return "text/html";
    if (y.endsWith(".js")) return "text/javascript";
    if (y.endsWith(".css")) return "text/css";
    if (y.endsWith(".json")) return "application/json";
    if (y.endsWith(".webp")) return "image/webp";
    if (y.endsWith(".woff2")) return "font/woff2";
    return "text/plain";
  }

  @Override public void onBackPressed() {
    w.evaluateJavascript("globalThis.geriTusu ? geriTusu() : false", s -> { if (!"true".equals(s)) moveTaskToBack(true); });
  }
  @Override protected void onPause() { super.onPause(); w.onPause(); }
  @Override protected void onResume() { super.onResume(); w.onResume(); }
  @Override protected void onDestroy() { w.destroy(); super.onDestroy(); }
}
