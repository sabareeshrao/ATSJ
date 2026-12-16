import java.util.function.Predicate;

public final class CaptureProbe {
    public static void main(String[] args) {
        int threshold = 4;
        int selectedMinimum = threshold;
        Predicate<Integer> matches = count -> count >= selectedMinimum;
        threshold = 10;

        System.out.println("Current selection=" + threshold);
        System.out.println("Captured match for 4=" + matches.test(4));
        System.out.println("Captured match for 3=" + matches.test(3));
        if (!matches.test(4) || matches.test(3)) throw new AssertionError("Expected captured minimum 4");
    }
}
