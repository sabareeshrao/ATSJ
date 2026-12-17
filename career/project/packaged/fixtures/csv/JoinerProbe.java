import java.util.List;
import java.util.StringJoiner;
import java.util.stream.Collectors;

public class JoinerProbe {
    public static void main(String[] args) {
        List<String> values = List.of("A", "B", "C");
        StringJoiner joiner = new StringJoiner(",", "[", "]");
        System.out.println("Empty with delimiters=" + joiner);
        joiner.setEmptyValue("(none)");
        System.out.println("Explicit empty value=" + joiner);
        for (String value : values) joiner.add(value);
        System.out.println("Joiner after add=" + joiner);
        System.out.println("String.join=" + String.join(",", values));
        System.out.println("Collectors.joining=" + values.stream().collect(Collectors.joining(",")));
        StringJoiner records = new StringJoiner("\r\n", "", "\r\n");
        records.add("id,images,bytes").add("\"A\",1,10");
        System.out.println("CRLF records visible=" + records.toString().replace("\r", "\\r").replace("\n", "\\n"));
    }
}
