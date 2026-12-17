import java.math.BigInteger;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.SurveyExactTotals;

public class ExactNarrowingProbe {
    public static void main(String[] args) {
        AcceptedSurvey row = AcceptedSurvey.from(new SurveyRecord("BOUNDARY", 1, Long.MAX_VALUE, 0, 0));
        SurveyExactTotals one = SurveyExactTotals.from(row);
        SurveyExactTotals both = one.plus(one);
        System.out.println("Single legacy bytes=" + one.bytesAsLongExact());
        System.out.println("Exact combined bytes=" + both.bytes());
        try {
            both.bytesAsLongExact();
            throw new AssertionError("Unchecked narrowing remains");
        } catch (ArithmeticException e) {
            System.out.println("Legacy narrowing rejected: " + e.getClass().getSimpleName() + ": " + e.getMessage());
        }
        if (!both.bytes().equals(new BigInteger("18446744073709551614"))) {
            throw new AssertionError("Exact count changed");
        }
        System.out.println("PASS Exact total preserved; unsafe export blocked");
    }
}
