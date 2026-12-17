import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.zip.ZipFile;
import com.atsj.survey.service.CsvFilePublisher;
import com.atsj.survey.service.ZipCsvPublisher;

public class FinishedZipProbe {
    public static void main(String[] args) throws Exception {
        Path path = Path.of(args[0]);
        ZipCsvPublisher.publish(path, List.of(), s -> true, CsvFilePublisher.Mode.CREATE);
        try (ZipFile zip = new ZipFile(path.toFile())) {
            var entry = zip.getEntry(ZipCsvPublisher.ENTRY_NAME);
            if (zip.size() != 1 || entry == null || entry.getSize() != 17) {
                throw new AssertionError("Incomplete ZIP");
            }
            System.out.println("Closed archive bytes=" + Files.size(path));
            System.out.println("Entry=" + entry.getName() + "; uncompressed bytes=" + entry.getSize());
            System.out.println("PASS complete central directory");
        }
    }
}
