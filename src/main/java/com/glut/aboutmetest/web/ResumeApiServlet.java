package com.glut.aboutmetest.web;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.glut.aboutmetest.service.ResumeService;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;

@WebServlet(name = "resumeApiServlet", urlPatterns = "/api/resume")
public class ResumeApiServlet extends HttpServlet {

    private final ResumeService resumeService = new ResumeService();
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException {
        response.setCharacterEncoding("UTF-8");
        response.setContentType("application/json;charset=UTF-8");
        objectMapper.writeValue(response.getWriter(), resumeService.getResume());
    }
}
