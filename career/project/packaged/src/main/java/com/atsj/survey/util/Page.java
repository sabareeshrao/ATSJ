package com.atsj.survey.util;

import java.util.List;

public final class Page<T> {
    private final List<T> items;
    private final int offset;
    private final int total;

    private Page(List<? extends T> items, int offset, int total) {
        this.items = List.copyOf(items);
        this.offset = offset;
        this.total = total;
    }

    public static <T> Page<T> from(List<? extends T> source, int offset, int limit) {
        if (source == null) throw new IllegalArgumentException("MISSING_PAGE_SOURCE");
        int total = source.size();
        if (offset < 0 || offset > total) throw new IllegalArgumentException("INVALID_PAGE_OFFSET");
        if (limit <= 0) throw new IllegalArgumentException("INVALID_PAGE_LIMIT");
        int end = offset + Math.min(limit, total - offset);
        return new Page<>(source.subList(offset, end), offset, total);
    }

    public List<T> getItems() { return items; }
    public int getOffset() { return offset; }
    public int getTotal() { return total; }
    public int getNextOffset() { return offset + items.size(); }
    public boolean hasNext() { return getNextOffset() < total; }
}
