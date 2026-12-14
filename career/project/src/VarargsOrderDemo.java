public class VarargsOrderDemo {
    static void report(String source, int... counts) {
        System.out.println(source + ": " + counts.length);
    }
    public static void main(String[] args) {
        report("IMPORT", 4, 6);
        report("MANUAL");
    }
}
