import java.util.Arrays;

public final class PrimitiveTotalsBrokenProbe {
    public static void main(String[] args) {
        int[] images = {Integer.MAX_VALUE, 1};
        long[] bytes = {Long.MAX_VALUE, 1L};
        int imageTotal = Arrays.stream(images).sum();
        long byteTotal = Arrays.stream(bytes).sum();
        System.out.println("IntStream sum=" + imageTotal);
        System.out.println("LongStream sum=" + byteTotal);
        if (imageTotal < 0 || byteTotal < 0)
            throw new AssertionError("Non-negative inputs produced negative totals");
    }
}
