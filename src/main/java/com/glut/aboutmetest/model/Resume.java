package com.glut.aboutmetest.model;

import java.util.List;

public record Resume(
        String name,
        String title,
        String targetRole,
        String tagline,
        String summary,
        List<String> strengths,
        ContactInfo contact,
        Education education,
        List<SkillCategory> skillCategories,
        List<Project> projects,
        List<TimelineItem> experiences,
        List<String> certificates,
        List<String> awards,
        List<String> selfEvaluation
) {
    public record ContactInfo(
            String phone,
            String email,
            String city,
            String github,
            String portfolio,
            String wechat
    ) {
    }

    public record Education(
            String school,
            String major,
            String degree,
            String period,
            String gpa,
            String ranking,
            List<String> courses
    ) {
    }

    public record SkillCategory(
            String name,
            String summary,
            List<String> items
    ) {
    }

    public record Project(
            String name,
            String role,
            String period,
            String description,
            List<String> achievements,
            List<String> tools
    ) {
    }

    public record TimelineItem(
            String type,
            String title,
            String organization,
            String period,
            String description,
            List<String> highlights
    ) {
    }
}

