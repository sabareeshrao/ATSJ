import java.nio.charset.StandardCharsets;
import java.util.List;
import com.atsj.survey.domain.AcceptedSurvey;
import com.atsj.survey.domain.SurveyRecord;
import com.atsj.survey.service.SurveyCsvExport;

public class CsvRoundTripFixture {
    private static AcceptedSurvey row(String id, int images, long bytes) {
        return AcceptedSurvey.from(new SurveyRecord(id, images, bytes, 0, 0));
    }
    public static void main(String[] args) throws Exception {
        var duplicate = row("SUR-A,B", 1, 10);
        String csv = SurveyCsvExport.render(List.of(
                duplicate, row("SUR-\"quote\"", 2, 20), row("SUR-LF\nnext", 3, 30),
                row("SUR-CR\rnext", 4, 40), row("SUR-CRLF\r\nnext", 5, 50),
                row(" SUR-తెలుగు-😀\\ ", 6, 60), row("SUR-tab\tend", 7, 70),
                row("=1+1", 8, 80), duplicate, row("SUR-MAX", Integer.MAX_VALUE, Long.MAX_VALUE)),
                s -> true);
        System.out.write(csv.getBytes(StandardCharsets.UTF_8));
        System.out.flush();
        if (System.out.checkError()) throw new java.io.IOException("CSV_WRITE_FAILED");
    }
}
