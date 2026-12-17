import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;

public class DuplicateReceiptProbe {
    public static void main(String[] args) throws Exception {
        String text = "ATSJ-RECEIPT/1\nfilename=inventory.zip\nbytes=3\nbytes=9\n"
                + "sha256=ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad\n"
                + "observedAt=2026-12-17T00:00:00Z\nprovenance=LOCAL_READ_SHA256\n";
        Files.writeString(Path.of(args[0]), text, StandardCharsets.UTF_8);
        var values = new HashMap<String, String>();
        for (String line : text.split("\n")) {
            int separator = line.indexOf('=');
            if (separator >= 0) values.put(line.substring(0, separator), line.substring(separator + 1));
        }
        System.out.println("First bytes=3; later bytes=9; naive stored bytes=" + values.get("bytes"));
        if (values.get("bytes").equals("9")) throw new AssertionError("Duplicate field silently overwrote initial receipt value");
    }
}
