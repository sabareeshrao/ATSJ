package com.atsj.survey.cli;

import com.atsj.survey.domain.SourceCategory;
import com.atsj.survey.service.RoutePolicy;

public class InternalPolicyDraft {
    public static void main(String[] args) {
        System.out.println(RoutePolicy.queue(SourceCategory.IMPORT));
    }
}
