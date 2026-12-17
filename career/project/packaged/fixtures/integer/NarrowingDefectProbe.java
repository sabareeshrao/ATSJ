import java.math.BigInteger;

public class NarrowingDefectProbe {
    public static void main(String[] args) {
        BigInteger exact = BigInteger.valueOf(Long.MAX_VALUE).multiply(BigInteger.TWO);
        long exported = exact.longValue();
        System.out.println("Exact byte total=" + exact);
        System.out.println("Legacy exported long=" + exported);
        if (!exact.equals(BigInteger.valueOf(exported))) {
            throw new AssertionError("Narrowing silently corrupted exact byte count");
        }
    }
}
