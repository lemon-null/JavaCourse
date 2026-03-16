package com.glut.aboutmetest.service;

import com.glut.aboutmetest.model.Resume;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class ResumeServiceTest {

    private final ResumeService resumeService = new ResumeService();

    @Test
    void shouldBuildResumeWithCoreSections() {
        Resume resume = resumeService.getResume();

        assertNotNull(resume);
        assertEquals("2026届电子商务专业应届毕业生", resume.title());
        assertNotNull(resume.contact());
        assertFalse(resume.skillCategories().isEmpty());
        assertFalse(resume.projects().isEmpty());
        assertFalse(resume.experiences().isEmpty());
        assertFalse(resume.awards().isEmpty());
    }

    @Test
    void shouldContainAtLeastOneInternshipAndCampusExperience() {
        Resume resume = resumeService.getResume();

        assertTrue(resume.experiences().stream().anyMatch(item -> "实习".equals(item.type())));
        assertTrue(resume.experiences().stream().anyMatch(item -> "校园".equals(item.type())));
    }
}
