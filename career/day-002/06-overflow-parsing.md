String text = Integer.toString(120);
int parsed = Integer.parseInt(text);
int overflow = Integer.MAX_VALUE + 1;
// Integer.parseInt("SUR-101") throws NumberFormatException.
// Math.addExact(Integer.MAX_VALUE, 1) throws ArithmeticException.
