import java.nio.file.Path;

public class NaiveResolveProbe {
    public static void main(String[] args) {
        Path root = Path.of(args[0]).toAbsolutePath().normalize();
        Path result = root.resolve("../outside.zip").normalize();
        System.out.println("Naive candidate=" + result);
        System.out.println("Candidate inside root=" + result.startsWith(root));
        if (!result.startsWith(root)) throw new AssertionError("Naive resolve escaped configured root");
    }
}
