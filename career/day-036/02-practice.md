# Independent practice
1. In an isolated build directory, create an existing file and reproduce the default write truncation defect. Explain why CREATE_NEW prevents overwrite but direct creation does not guarantee complete content is visible from the first appearance.
2. Publish a Unicode CSV using the staged CREATE mode and compare its bytes to the earlier stdout export. Repeat CREATE on the same file and independently verify unchanged bytes; choose REPLACE explicitly and inspect the new records.
3. Test an absent parent, directory collision and malformed text. Inspect staging cleanup and explain why a provider that cannot create hard links or perform atomic moves must surface a failure.
4. Distinguish atomic name publication, crash durability and security of the output directory; these are different guarantees.
