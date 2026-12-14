int count = 120;
long widened = count;            // implicit widening
double resolution = 12.75;
int narrowed = (int) resolution; // explicit narrowing
byte a = 40, b = 50;
int promoted = a + b;            // binary numeric promotion

// byte invalid = a + b;         // int result requires conversion
// int invalid = resolution;     // explicit cast required
