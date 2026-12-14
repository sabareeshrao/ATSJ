public class LoopAuditDemo {
    public static void main(String[] args) {
        int[] counts = {120, 0, 75, -1, 42};
        System.out.println("Indexed traversal:");
        for (int i = 0; i < counts.length; i++) {
            System.out.println(i + ": " + counts[i]);
        }
        int accepted = 0;
        for (int count : counts) {
            if (count > 0) accepted++;
        }
        System.out.println("Enhanced accepted: " + accepted);
        System.out.println("Continue:");
        for (int count : counts) {
            if (count <= 0) continue;
            System.out.println(count);
        }
        System.out.println("Break:");
        for (int count : counts) {
            if (count <= 0) break;
            System.out.println(count);
        }
    }
}
