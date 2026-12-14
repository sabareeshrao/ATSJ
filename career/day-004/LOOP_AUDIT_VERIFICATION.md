# Supplemental loop verification

Actual Linux OpenJDK 21.0.12.1, from career/project, with existing out directory. Steps 44, 45 and 47 are supplemented, not renumbered.

```text
$ javac -d out src/LoopAuditDemo.java
(No stdout/stderr)
Exit code: 0
```

```text
$ java -cp out LoopAuditDemo
Indexed traversal:
0: 120
1: 0
2: 75
3: -1
4: 42
Enhanced accepted: 3
Continue:
120
75
42
Break:
120
Exit code: 0
```
