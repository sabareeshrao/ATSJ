import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

public class DefaultWriteDefectProbe {
    public static void main(String[] args) throws Exception {
        Path target = Path.of(args[0]);
        Files.writeString(target, "ORIGINAL", StandardCharsets.UTF_8);
        Files.writeString(target, "NEW", StandardCharsets.UTF_8);
        String actual = Files.readString(target, StandardCharsets.UTF_8);
        System.out.println("Before=ORIGINAL; after default write=" + actual);
        if (!actual.equals("ORIGINAL")) throw new AssertionError("Default write silently replaced prior export");
    }
}
