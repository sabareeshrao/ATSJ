import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class MatcherBasicsProbe {
    public static void main(String[] args) {
        Pattern pattern = Pattern.compile("PR-(?<date>[0-9]{8})-(?<sequence>[0-9]{6})");
        String valid = "PR-20261216-000042";
        String prefixed = "LOG: " + valid;
        String suffixed = valid + " discarded";
        System.out.println("Valid matches=" + pattern.matcher(valid).matches());
        System.out.println("Prefix matches=" + pattern.matcher(prefixed).matches()
                + " find=" + pattern.matcher(prefixed).find()
                + " lookingAt=" + pattern.matcher(prefixed).lookingAt());
        System.out.println("Suffix matches=" + pattern.matcher(suffixed).matches()
                + " find=" + pattern.matcher(suffixed).find()
                + " lookingAt=" + pattern.matcher(suffixed).lookingAt());
        Matcher matcher = pattern.matcher(prefixed);
        if (matcher.find()) {
            System.out.println("Match=" + matcher.group(0) + " start=" + matcher.start());
            System.out.println("Date=" + matcher.group("date") + " sequence=" + matcher.group("sequence"));
        }
        String log = "IMG-A;IMG-B;";
        for (String regex : new String[]{"IMG-.*;", "IMG-.*?;", "IMG-.*+;"}) {
            Matcher token = Pattern.compile(regex).matcher(log);
            System.out.println(regex + " -> " + (token.find() ? token.group() : "no match"));
        }
        System.out.println("Dot wildcard=" + Pattern.compile("tile.tif").matcher("tileXtif").matches());
        System.out.println("Escaped dot=" + Pattern.compile("tile\\.tif").matcher("tileXtif").matches());
        System.out.println("Quoted literal=" + Pattern.compile(Pattern.quote("tile.tif")).matcher("tile.tif").matches());
    }
}
