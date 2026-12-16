import java.util.Arrays;

public final class PrimitiveTotalsProbe {
    private static long imageTotal(int[] images) {
        return Arrays.stream(images).asLongStream().reduce(0L, Math::addExact);
    }

    private static long byteTotal(long[] bytes) {
        return Arrays.stream(bytes).reduce(0L, Math::addExact);
    }

    public static void main(String[] args) {
        int[] images = {Integer.MAX_VALUE, 1};
        long widened = imageTotal(images);
        System.out.println("Widened image total=" + widened);
        if (widened != 2147483648L) throw new AssertionError("Incorrect image total");
        long ordinary = byteTotal(new long[]{20L, 22L});
        System.out.println("Exact normal byte total=" + ordinary);
        if (ordinary != 42L) throw new AssertionError("Incorrect byte total");
        try {
            byteTotal(new long[]{Long.MAX_VALUE, 1L});
            throw new AssertionError("Expected overflow rejection");
        } catch (ArithmeticException e) {
            System.out.println("Exact byte overflow rejected: " + e.getClass().getSimpleName());
        }
    }
}
