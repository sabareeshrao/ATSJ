import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public final class CollectorCollisionProbe {
    public static void main(String[] args) {
        var words = List.of("A", "BB", "CC", "DDD");
        Map<Integer, List<String>> grouped = words.stream().collect(
                Collectors.groupingBy(String::length, LinkedHashMap::new, Collectors.toList()));
        System.out.println("Grouped=" + grouped);
        if (!grouped.equals(Map.of(1, List.of("A"), 2, List.of("BB", "CC"), 3, List.of("DDD"))))
            throw new AssertionError("Lost word");
        System.out.println("All words retained=true");
    }
}
