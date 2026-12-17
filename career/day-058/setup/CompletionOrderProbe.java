import java.util.*;
import java.util.concurrent.*;

public class CompletionOrderProbe {
    public static void main(String[] args) throws Exception {
        try (ExecutorService pool = Executors.newFixedThreadPool(2)) {
            CompletionService<String> ready = new ExecutorCompletionService<>(pool);
            CountDownLatch release = new CountDownLatch(1);
            ready.submit(() -> { release.await(); return "SUR-A"; });
            ready.submit(() -> "SUR-B");
            String first;
            try { first = ready.take().get(); }
            finally { release.countDown(); }
            List<String> result = List.of(first, ready.take().get());
            System.out.println("Input order: [SUR-A, SUR-B]");
            System.out.println("Completion-order collection: " + result);
            if (!result.equals(List.of("SUR-A", "SUR-B")))
                throw new AssertionError("COMPLETION_ORDER_CHANGED_INPUT_ORDER");
        }
    }
}
