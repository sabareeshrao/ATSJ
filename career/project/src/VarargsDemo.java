public class VarargsDemo {
    static int total(int... counts) {
        int sum = 0;
        for (int count : counts) sum += count;
        return sum;
    }
    static String choose(int count) { return "fixed"; }
    static String choose(int... counts) { return "varargs"; }
    public static void main(String[] args) {
        int[] counts = {4, 6, 8};
        System.out.println("Zero: " + total());
        System.out.println("One: " + total(4));
        System.out.println("Many: " + total(4, 6, 8));
        System.out.println("Array: " + total(counts));
        System.out.println("Choose one: " + choose(4));
        System.out.println("Choose many: " + choose(4, 6));
        System.out.println("Choose array: " + choose(counts));
    }
}
