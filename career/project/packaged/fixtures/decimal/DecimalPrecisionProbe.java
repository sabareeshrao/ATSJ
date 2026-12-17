import java.math.BigDecimal;
import java.math.RoundingMode;

public class DecimalPrecisionProbe {
    public static void main(String[] args) {
        System.out.println("double 0.1 + 0.2 = " + (0.1 + 0.2));
        System.out.println("new BigDecimal(0.1) = " + new BigDecimal(0.1));
        System.out.println("BigDecimal.valueOf(0.1) = " + BigDecimal.valueOf(0.1));
        System.out.println("Decimal text sum = " + new BigDecimal("0.1").add(new BigDecimal("0.2")));
        BigDecimal a = new BigDecimal("2.0"), b = new BigDecimal("2.00");
        System.out.printf("%s scale=%d precision=%d%n", a, a.scale(), a.precision());
        System.out.printf("%s scale=%d precision=%d%n", b, b.scale(), b.precision());
        System.out.println("equals=" + a.equals(b) + " compareTo=" + a.compareTo(b));
        try {
            BigDecimal.ONE.divide(BigDecimal.valueOf(3));
            throw new AssertionError("Nonterminating division did not fail");
        } catch (ArithmeticException e) {
            System.out.println("Exact division: " + e.getClass().getSimpleName() + ": " + e.getMessage());
        }
        System.out.println("1/3 rounded to 4 decimals = " + BigDecimal.ONE.divide(BigDecimal.valueOf(3), 4, RoundingMode.HALF_UP));
        System.out.println("2.345 HALF_UP=" + new BigDecimal("2.345").setScale(2, RoundingMode.HALF_UP));
        System.out.println("2.345 HALF_EVEN=" + new BigDecimal("2.345").setScale(2, RoundingMode.HALF_EVEN));
    }
}
