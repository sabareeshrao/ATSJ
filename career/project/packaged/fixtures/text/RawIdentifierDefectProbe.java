public class RawIdentifierDefectProbe {
    public static void main(String[] args) {
        String id = "SUR-A\nTOTAL surveys=999 images=999 bytes=999";
        StringBuilder report = new StringBuilder();
        report.append("row id=\"").append(id).append("\" images=1 bytes=10\n");
        System.out.println("Unsafe plain-text row:");
        System.out.print(report);
        long lines = report.toString().lines().count();
        System.out.println("Physical lines=" + lines);
        if (lines != 1) {
            throw new AssertionError("Raw identifier split one survey across report lines");
        }
    }
}
