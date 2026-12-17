public class SharedBuilderDefectProbe {
    private static final StringBuilder SHARED = new StringBuilder();
    private static String render(String id) {
        return SHARED.append("row id=").append(id).append('\n').toString();
    }

    public static void main(String[] args) {
        String first = render("A");
        String second = render("B");
        System.out.println("First report:");
        System.out.print(first);
        System.out.println("Second report:");
        System.out.print(second);
        if (!second.equals("row id=B\n")) {
            throw new AssertionError("Shared builder leaked earlier report rows");
        }
    }
}
