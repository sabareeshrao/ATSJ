for (int count : counts) {
    if (count <= 0) continue;
    System.out.println(count);
}
for (int count : counts) {
    if (count <= 0) break;
    System.out.println(count);
}
// continue skips the remainder of this iteration.
// break exits the nearest loop.
// return exits the entire method.
