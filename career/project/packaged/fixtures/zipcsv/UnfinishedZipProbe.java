import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.zip.ZipEntry;
import java.util.zip.ZipFile;
import java.util.zip.ZipOutputStream;

public class UnfinishedZipProbe {
    public static void main(String[] args) throws Exception {
        Path path = Path.of(args[0]);
        try (ZipOutputStream zip = new ZipOutputStream(Files.newOutputStream(path))) {
            zip.putNextEntry(new ZipEntry("inventory.csv"));
            zip.write("id,images,bytes\r\n".getBytes(StandardCharsets.UTF_8));
            zip.closeEntry();
            zip.flush();
            System.out.println("Bytes before central directory=" + Files.size(path));
            try (ZipFile ignored = new ZipFile(path.toFile())) {
                throw new AssertionError("Unfinished ZIP unexpectedly opened");
            } catch (java.util.zip.ZipException ex) {
                System.out.println("Cannot read unfinished archive: " + ex.getMessage());
                throw new AssertionError("ZIP entry closed but central directory not finished", ex);
            }
        } finally {
            try (ZipFile complete = new ZipFile(path.toFile())) {
                System.out.println("After ZIP closure entries=" + complete.size());
            }
        }
    }
}
