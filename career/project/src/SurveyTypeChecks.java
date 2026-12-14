public class SurveyTypeChecks {
    public static void main(String[] args) {
        int count = 120;
        long widened = count;
        double resolution = 12.75;
        int narrowed = (int) resolution;
        byte a = 40, b = 50;
        int promoted = a + b;
        Integer optionalCount = null;
        System.out.println("Widened: " + widened + ", narrowed: " + narrowed);
        System.out.println("Promoted: " + promoted + ", optional: " + optionalCount);
        System.out.println("Bases: " + 120 + ", " + 0x78 + ", " + 0b1111000 + ", " + 0170);
        System.out.println("Overflow: " + (Integer.MAX_VALUE + 1));
        String text = Integer.toString(count);
        System.out.println("Parsed: " + Integer.parseInt(text));
        try {
            Integer.parseInt("SUR-101");
        } catch (NumberFormatException e) {
            System.out.println("Invalid integer: NumberFormatException");
        }
    }
}
