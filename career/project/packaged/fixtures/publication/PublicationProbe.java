import java.nio.charset.StandardCharsets;
import java.nio.file.FileAlreadyExistsException;
import java.nio.file.Files;
import java.nio.file.Path;
import com.atsj.survey.service.CsvFilePublisher;

public class PublicationProbe {
    public static void main(String[] args) throws Exception {
        Path target = Path.of(args[0]);
        String original = Files.readString(target, StandardCharsets.UTF_8);
        String csv = "id,images,bytes\r\n\"SUR-తెలుగు\",1,10\r\n";
        try {
            CsvFilePublisher.publish(target, csv, CsvFilePublisher.Mode.CREATE);
            throw new AssertionError("Existing export was replaced");
        } catch (FileAlreadyExistsException expected) {
            System.out.println("CREATE rejected existing target: " + expected.getClass().getSimpleName());
        }
        if (!Files.readString(target, StandardCharsets.UTF_8).equals(original)) {
            throw new AssertionError("Existing export changed");
        }
        System.out.println("Prior bytes preserved=" + original);
        CsvFilePublisher.publish(target, csv, CsvFilePublisher.Mode.REPLACE);
        if (!Files.readString(target, StandardCharsets.UTF_8).equals(csv)) throw new AssertionError("Replacement mismatch");
        System.out.println("Explicit REPLACE bytes=" + Files.size(target));
        try (var entries = Files.list(target.toAbsolutePath().getParent())) {
            long temps = entries.filter(p -> p.getFileName().toString().startsWith(".atsj-export-")).count();
            if (temps != 0) throw new AssertionError("Staging files leaked");
            System.out.println("Temporary names remaining=" + temps);
        }
        System.out.println("PASS controlled publication");
    }
}
