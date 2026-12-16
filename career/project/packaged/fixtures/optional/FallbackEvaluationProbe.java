import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.function.Supplier;

public final class FallbackEvaluationProbe {
    public static void main(String[] args) {
        List<String> calls = new ArrayList<>();
        Supplier<String> fallback = () -> {
            calls.add("computed");
            return "Unavailable";
        };
        Optional<String> present = Optional.of("SUR-1602");
        System.out.println("orElse=" + present.orElse(fallback.get()) + " calls=" + calls.size());
        calls.clear();
        System.out.println("orElseGet=" + present.orElseGet(fallback) + " calls=" + calls.size());
        System.out.println("empty orElseGet=" + Optional.<String>empty().orElseGet(fallback)
                + " calls=" + calls.size());
    }
}
