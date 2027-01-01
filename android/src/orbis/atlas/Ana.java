package orbis.atlas;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.util.Base64;
import android.webkit.*;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

/** Oyunu paketin içindeki dosyalardan açan tek ekran. Dosyalar sanal bir https adresinden sunulur; internet gerekmez. */
public class Ana extends Activity {
  static final String KONAK = "oyun.atlasorbis.invalid";
  private WebView w;
  private ValueCallback<Uri[]> dosyaIstek;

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
    w.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> c, FileChooserParams p) {
        if (dosyaIstek != null) dosyaIstek.onReceiveValue(null);
        dosyaIstek = c;
        Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
        try { startActivityForResult(i, 7); return true; } catch (Exception e) { dosyaIstek = null; return false; }
      }
    });
    w.addJavascriptInterface(new Telefon(), "Telefon");
    setContentView(w);
    w.loadUrl("https://" + KONAK + "/");
  }

  @Override protected void onActivityResult(int no, int sonuc, Intent d) {
    super.onActivityResult(no, sonuc, d);
    if (no != 7 || dosyaIstek == null) return;
    dosyaIstek.onReceiveValue(sonuc == RESULT_OK && d != null && d.getData() != null ? new Uri[] { d.getData() } : null);
    dosyaIstek = null;
  }

  /** Oyunun paylaşma ekranını açmasını sağlar; başka hiçbir şeye erişim vermez. */
  private class Telefon {
    @JavascriptInterface public void metin(String m) { ac(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, m)); }
    @JavascriptInterface public void dosya(String ad, String b64) {
      try {
        File k = new File(getCacheDir(), "paylas"); k.mkdirs();
        File f = new File(k, ad.replaceAll("[^A-Za-z0-9._-]", "_"));
        try (FileOutputStream o = new FileOutputStream(f)) { o.write(Base64.decode(b64, Base64.DEFAULT)); }
        Uri u = Uri.parse("content://" + Paylas.YER + "/" + f.getName());
        Intent i = new Intent(Intent.ACTION_SEND).setType(getContentResolver().getType(u)).putExtra(Intent.EXTRA_STREAM, u);
        i.setClipData(android.content.ClipData.newRawUri("", u));
        ac(i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION));
      } catch (IOException e) { /* yer yoksa paylaşılamaz */ }
    }
    private void ac(Intent i) { runOnUiThread(() -> { try { startActivity(Intent.createChooser(i, "Paylaş").addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)); } catch (Exception e) { /* paylaşacak uygulama yok */ } }); }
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
