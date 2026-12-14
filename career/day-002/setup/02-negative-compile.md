Create a temporary file outside the project:
class InvalidPrimitive { int count = null; }

Run javac InvalidPrimitive.java.
Expected: compilation failure.
Delete the temporary file; keep the project build clean.
