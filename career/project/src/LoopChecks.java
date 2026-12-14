public class LoopChecks {
    public static void main(String[] args) {
        int i = 0;
        while (i < 3) i++;
        System.out.println("While count: " + i);
        int attempts = 0;
        do { attempts++; } while (attempts < 0);
        System.out.println("Do-while attempts: " + attempts);
        int n = 2;
        System.out.println("Postfix: " + n++ + ", now: " + n);
        System.out.println("Prefix: " + ++n + ", now: " + n);
        System.out.println("Post-decrement: " + n-- + ", now: " + n);
        System.out.println("Pre-decrement: " + --n + ", now: " + n);
        int visited = 0;
        for (int count : new int[]{3, 0, 5}) {
            if (count == 0) break;
            visited++;
        }
        System.out.println("Visited before break: " + visited);
    }
}
