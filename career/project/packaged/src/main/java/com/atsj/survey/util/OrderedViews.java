package com.atsj.survey.util;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public final class OrderedViews {
    private OrderedViews() {}

    public static <T extends Comparable<? super T>> List<T> natural(List<? extends T> source) {
        return sorted(source, Comparator.naturalOrder());
    }

    public static <T> List<T> sorted(List<? extends T> source, Comparator<? super T> order) {
        if (source == null) throw new IllegalArgumentException("MISSING_REVIEW_SOURCE");
        if (order == null) throw new IllegalArgumentException("MISSING_REVIEW_COMPARATOR");
        List<T> copy = new ArrayList<>(List.copyOf(source));
        copy.sort(order);
        return List.copyOf(copy);
    }
}
