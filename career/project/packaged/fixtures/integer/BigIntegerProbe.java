import java.math.BigInteger;

public class BigIntegerProbe {
    public static void main(String[] args) {
        BigInteger max = BigInteger.valueOf(Long.MAX_VALUE);
        BigInteger beyond = max.add(BigInteger.ONE);
        System.out.println("Long.MAX_VALUE=" + max);
        System.out.println("Add one exactly=" + beyond);
        System.out.println("Two maximum values=" + max.add(max));
        System.out.println("Original unchanged=" + max);
        System.out.println("Multiply=" + beyond.multiply(BigInteger.valueOf(3)));
        System.out.println("Compare to max=" + beyond.compareTo(max));
        System.out.println("Bit length=" + beyond.bitLength());
        System.out.println("Truncated long=" + beyond.longValue());
        try {
            beyond.longValueExact();
            throw new AssertionError("Out-of-range value unexpectedly converted");
        } catch (ArithmeticException e) {
            System.out.println("Exact conversion rejected: " + e.getClass().getSimpleName() + ": " + e.getMessage());
        }
        BigInteger parsed = new BigInteger("18446744073709551614");
        System.out.println("Decimal string round trip=" + parsed.equals(max.add(max)));
    }
}
