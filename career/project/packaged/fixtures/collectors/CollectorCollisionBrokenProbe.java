import java.util.List;
import java.util.function.Function;
import java.util.stream.Collectors;

public final class CollectorCollisionBrokenProbe {
    public static void main(String[] args) {
        var words = List.of("A", "BB", "CC", "DDD");
        System.out.println("Input=" + words);
        System.out.println(words.stream().collect(
                Collectors.toMap(String::length, Function.identity())));
    }
}
