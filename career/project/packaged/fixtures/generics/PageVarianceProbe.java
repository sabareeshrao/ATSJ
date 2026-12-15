import java.util.List;
import com.atsj.survey.util.Page;

public final class PageVarianceProbe {
    public static void main(String[] args) {
        List<String> ids = List.of("SUR-1602", "SUR-1601");
        Page<CharSequence> page = Page.<CharSequence>from(ids, 0, 1);
        CharSequence first = page.getItems().get(0);
        System.out.println("First=" + first + " Length=" + first.length());
        Page<String> strings = Page.from(ids, 0, 1);
        Page<Integer> numbers = Page.from(List.of(10, 20), 0, 1);
        System.out.println("Same runtime class=" + (strings.getClass() == numbers.getClass()));
    }
}
