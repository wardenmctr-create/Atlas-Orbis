package orbis.atlas;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import java.io.File;
import java.io.FileNotFoundException;

/** Paylaşılan dünya dosyasını ve resimleri, yalnız izin verilen uygulamaya, yalnız okunur açar. */
public class Paylas extends ContentProvider {
  static final String YER = "orbis.atlas.paylas";
  private File bul(Uri u) { String a = u.getLastPathSegment(); return a == null || !a.matches("[A-Za-z0-9_-][A-Za-z0-9._-]*") ? null : new File(new File(getContext().getCacheDir(), "paylas"), a); }
  @Override public boolean onCreate() { return true; }
  @Override public String getType(Uri u) { String y = String.valueOf(u.getLastPathSegment()); return y.endsWith(".png") ? "image/png" : y.endsWith(".mp4") ? "video/mp4" : y.endsWith(".webm") ? "video/webm" : "application/octet-stream"; }
  @Override public ParcelFileDescriptor openFile(Uri u, String m) throws FileNotFoundException {
    File f = bul(u); if (f == null || !"r".equals(m)) throw new FileNotFoundException();
    return ParcelFileDescriptor.open(f, ParcelFileDescriptor.MODE_READ_ONLY);
  }
  @Override public Cursor query(Uri u, String[] p, String s, String[] a, String o) {
    File f = bul(u); MatrixCursor c = new MatrixCursor(new String[] { OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE });
    if (f != null) c.addRow(new Object[] { f.getName(), f.length() });
    return c;
  }
  @Override public Uri insert(Uri u, ContentValues v) { return null; }
  @Override public int delete(Uri u, String s, String[] a) { return 0; }
  @Override public int update(Uri u, ContentValues v, String s, String[] a) { return 0; }
}
