import java.util.List;
import java.util.stream.Stream;

public final class StreamReuseProbe {
    private static Stream<String> selection(List<Integer> source) {
        return source.stream()
                .filter(n -> {
                    System.out.println("Filter=" + n);
                    return n >= 4;
                })
                .map(n -> {
                    System.out.println("Map=" + n);
                    return "IMG-" + n;
                });
    }

    public static void main(String[] args) {
        List<Integer> source = List.of(3, 4, 20, 10);
        Stream<String> pipeline = selection(source);
        System.out.println("Pipeline assembled");
        String first = pipeline.findFirst().orElse("<none>");
        System.out.println("First=" + first);
        List<String> all = selection(source).toList();
        System.out.println("All=" + all);
        if (!first.equals("IMG-4") || !all.equals(List.of("IMG-4", "IMG-20", "IMG-10")))
            throw new AssertionError("Unexpected pipeline output");
    }
}
