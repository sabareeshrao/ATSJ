import java.io.BufferedWriter;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

public class UnclosedBufferProbe {
    public static void main(String[] args) throws Exception {
        Path target = Path.of(args[0]);
        try (BufferedWriter writer = Files.newBufferedWriter(target, StandardCharsets.UTF_8)) {
            writer.write("id,images,bytes\r\n");
            long visible = Files.size(target);
            System.out.println("File bytes before buffer closes=" + visible);
            if (visible != 17) throw new AssertionError("Buffer not flushed before premature publication");
        } finally {
            System.out.println("File bytes after resource closure=" + Files.size(target));
        }
    }
}
