package com.atsj.survey.build;

import static org.junit.jupiter.api.Assertions.*;
import java.lang.reflect.InvocationTargetException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashSet;
import java.util.List;
import java.util.stream.Stream;
import org.junit.jupiter.api.DynamicTest;
import org.junit.jupiter.api.TestFactory;

/** Each existing packaged test entry point gets its own JUnit result. */
final class PackagedRegressionTest {
    @TestFactory
    Stream<DynamicTest> legacyMains() throws Exception {
        List<String> mains = Files.readAllLines(Path.of("packaged/regression-mains.txt"));
        assertFalse(mains.isEmpty(), "Regression registry must not be empty");
        assertEquals(mains.size(), new HashSet<>(mains).size(), "Duplicate regression entry");
        return mains.stream().map(name -> DynamicTest.dynamicTest(name, () -> runMain(name)));
    }

    private static void runMain(String name) throws Throwable {
        assertTrue(name.matches("com\\.atsj\\.survey\\.(?:service|cli)\\.[A-Za-z][A-Za-z0-9]*"),
                "Unexpected regression class: " + name);
        try {
            Class.forName(name).getMethod("main", String[].class)
                    .invoke(null, (Object) new String[0]);
        } catch (InvocationTargetException wrapped) {
            // JUnit must see the original assertion or exception, not a swallowed reflection error.
            throw wrapped.getCause();
        }
    }
}
