import java.util.HashSet;
import java.util.Set;
import com.atsj.survey.service.SurveyReviewValue;

public class RecordValueProbe {
    public static void main(String[] args) {
        SurveyReviewValue first = new SurveyReviewValue("SUR-1602", 10, 100);
        SurveyReviewValue same = new SurveyReviewValue("SUR-1602", 10, 100);
        SurveyReviewValue changed = new SurveyReviewValue("SUR-1602", 11, 100);
        System.out.println("Accessors=" + first.id() + "," + first.images() + "," + first.bytes());
        System.out.println("Same reference=" + (first == same));
        System.out.println("Same value=" + first.equals(same));
        System.out.println("Equal hash=" + (first.hashCode() == same.hashCode()));
        System.out.println("Changed value equal=" + first.equals(changed));
        Set<SurveyReviewValue> values = new HashSet<>();
        values.add(first); values.add(same); values.add(changed);
        System.out.println("Distinct values=" + values.size());
        System.out.println("Display=" + first);
    }
}
