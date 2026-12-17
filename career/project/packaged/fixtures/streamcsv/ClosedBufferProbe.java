import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import com.atsj.survey.service.CsvFilePublisher;
import com.atsj.survey.service.StreamingCsvFilePublisher;

public class ClosedBufferProbe {
    public static void main(String[] args) throws Exception {
        Path path = Path.of(args[0]);
        StreamingCsvFilePublisher.publish(path, List.of(), s -> true, CsvFilePublisher.Mode.CREATE);
        long bytes = Files.size(path);
        if (bytes != 17 || !Files.readString(path, StandardCharsets.UTF_8).equals("id,images,bytes\r\n")) {
            throw new AssertionError("Incomplete published file");
        }
        System.out.println("Complete bytes after staged writer closes=" + bytes);
        System.out.println("PASS closed buffer publication");
    }
}
