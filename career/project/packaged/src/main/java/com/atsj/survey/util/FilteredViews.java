package com.atsj.survey.util;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Predicate;

public final class FilteredViews {
    private FilteredViews() {}

    public static <T> List<T> matching(List<? extends T> source, Predicate<? super T> rule) {
        if (source == null) throw new IllegalArgumentException("MISSING_FILTER_SOURCE");
        if (rule == null) throw new IllegalArgumentException("MISSING_FILTER_RULE");

        List<T> snapshot = List.copyOf(source);
        List<T> matches = new ArrayList<>();
        for (T item : snapshot) {
            if (rule.test(item)) matches.add(item);
        }
        return List.copyOf(matches);
    }
}
