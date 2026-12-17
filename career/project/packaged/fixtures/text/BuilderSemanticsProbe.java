import java.math.BigInteger;

public class BuilderSemanticsProbe {
    public static void main(String[] args) {
        String original = "survey";
        String extended = original + "-report";
        System.out.println("Original string=" + original + " new string=" + extended);
        StringBuilder builder = new StringBuilder("images=");
        builder.append(37);
        String first = builder.toString();
        builder.append(" bytes=").append(new BigInteger("18446744073709551614"));
        System.out.println("Earlier String snapshot=" + first);
        System.out.println("Builder after append=" + builder);
        System.out.println("Length=" + builder.length() + " capacity sufficient=" + (builder.capacity() >= builder.length()));
        StringBuffer buffer = new StringBuffer("images=");
        buffer.append(37).append(" bytes=").append(new BigInteger("18446744073709551614"));
        System.out.println("StringBuffer text parity=" + buffer.toString().equals(builder.toString()));
        builder.setLength(0);
        System.out.println("Builder cleared length=" + builder.length() + " earlier snapshot=" + first);
    }
}
