import java.nio.file.Files;
import java.nio.file.Path;

public class SizeOnlyDefectProbe {
    public static void main(String[] args) throws Exception {
        Path original = Path.of(args[0]);
        Path changed = Path.of(args[1]);
        byte[] bytes = Files.readAllBytes(original);
        if (bytes.length == 0) throw new IllegalArgumentException("Fixture must be nonempty");
        bytes[0] ^= 1;
        Files.write(changed, bytes);
        long before = Files.size(original);
        long after = Files.size(changed);
        boolean accepted = before == after;
        System.out.println("Original bytes=" + before + "; changed bytes=" + after);
        System.out.println("Size-only accepted changed copy=" + accepted);
        if (accepted) throw new AssertionError("Size-only verification missed changed bytes");
    }
}
