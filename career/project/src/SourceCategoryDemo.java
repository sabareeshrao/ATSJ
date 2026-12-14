public class SourceCategoryDemo {
    public static void main(String[] args) {
        for (SourceCategory category : SourceCategory.values()) {
            System.out.println(category.name() + " | " + category.getLabel());
        }
        SourceCategory parsed = SourceCategory.fromExternal("IMPORT");
        System.out.println("Same constant: " + (parsed == SourceCategory.IMPORT));
        try {
            SourceCategory.fromExternal("import");
        } catch (IllegalArgumentException e) {
            System.out.println("Lowercase: " + e.getMessage());
        }
    }
}
