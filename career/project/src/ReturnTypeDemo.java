public class ReturnTypeDemo {
    static int count() { return 1; }
    static long countAsLong() { return 1L; }
    public static void main(String[] args) {
        System.out.println("int result: " + count());
        System.out.println("long result: " + countAsLong());
    }
}
