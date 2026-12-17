public class NaiveCsvDefectProbe {
    public static void main(String[] args) {
        String id = "SUR-A,B";
        String broken = String.join(",", id, "1", "10");
        System.out.println("Naively joined row=" + broken);
        int fields = broken.split(",", -1).length;
        System.out.println("Fields on unquoted comma split=" + fields);
        if (fields != 3) throw new AssertionError("Naive delimiter joining changed CSV column count");
    }
}
