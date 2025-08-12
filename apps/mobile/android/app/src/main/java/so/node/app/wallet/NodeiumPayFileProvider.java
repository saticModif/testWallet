package so.node.app.wallet;

import android.content.Context;
import android.net.Uri;

import androidx.core.content.FileProvider;

import java.io.File;

public class NodeiumPayFileProvider extends FileProvider {

   public static Uri getUriForFile(Context context, File file) {
       return getUriForFile(context, context.getPackageName() + ".nodeiumpayfile", file);
   }
}
