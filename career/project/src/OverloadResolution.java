public class OverloadResolution {
    static String select(int value) { return "int"; }
    static String select(long value) { return "long"; }
    static String select(Integer value) { return "Integer"; }
    static String widen(long value) { return "long"; }
    static String widen(Integer value) { return "Integer"; }
    static String describe(Object value) { return "Object"; }
    static String describe(String value) { return "String"; }

    public static void main(String[] args) {
        short small = 4;
        Integer boxed = 4;
        Object text = "SUR-401";
        System.out.println("int literal: " + select(4));
        System.out.println("long literal: " + select(4L));
        System.out.println("short: " + select(small));
        System.out.println("wrapper: " + select(boxed));
        System.out.println("widen or box: " + widen(4));
        System.out.println("null: " + describe(null));
        System.out.println("Object variable: " + describe(text));
    }
}
