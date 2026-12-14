int i = 0;
while (i < 3) {
    i++;
}
int attempts = 0;
do {
    attempts++;
} while (attempts < 0);
// while can execute zero times; do-while executes at least once.
// Ensure the condition can become false.
