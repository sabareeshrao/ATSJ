import java.math.BigDecimal;
import java.math.RoundingMode;

public class PrematureRoundProbe {
    public static void main(String[] args) {
        BigDecimal line = new BigDecimal("0.005");
        BigDecimal incorrect = line.setScale(2, RoundingMode.HALF_UP).add(line.setScale(2, RoundingMode.HALF_UP));
        BigDecimal required = line.add(line).setScale(2, RoundingMode.HALF_UP);
        System.out.println("Two exact lines: " + line + " + " + line);
        System.out.println("Rounded per line = " + incorrect);
        System.out.println("Rounded combined = " + required);
        if (!incorrect.equals(required)) throw new AssertionError("Premature rounding overstates batch estimate");
    }
}
