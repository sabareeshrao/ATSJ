boolean safe = count > 0 && bytes / count >= 0;
// When count is zero, && skips the division.
boolean invalid = count <= 0 || bytes < 0;
// When count is invalid, || skips its second operand.
// Boolean & and | evaluate both operands.
String label = count > 0 ? "PRESENT" : "MISSING";
