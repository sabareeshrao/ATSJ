import java.util.List;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.SurveyOrders;
import com.atsj.survey.util.OrderedViews;

public final class ByteOrderProbe {
    public static void main(String[] args) {
        AcceptedSurvey small = AcceptedSurvey.from(new SurveyRecord("A-SMALL", 1, 1L, 0, 0));
        AcceptedSurvey large = AcceptedSurvey.from(new SurveyRecord("Z-LARGE", 1, 4294967297L, 0, 0));
        System.out.println("Byte difference=" + (large.getBytes() - small.getBytes()));
        System.out.println("Comparison large vs small=" + SurveyOrders.BY_BYTES_DESC.compare(large, small));
        List<AcceptedSurvey> sorted = OrderedViews.sorted(List.of(small, large), SurveyOrders.BY_BYTES_DESC);
        System.out.println("First=" + sorted.get(0).getId());
        if (!"Z-LARGE".equals(sorted.get(0).getId())) {
            throw new AssertionError("Largest byte count must sort first");
        }
    }
}
