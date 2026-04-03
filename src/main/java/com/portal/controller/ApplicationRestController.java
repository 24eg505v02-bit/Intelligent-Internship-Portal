package com.portal.controller;

import com.portal.entity.Application;
import com.portal.entity.Internship;
import com.portal.entity.User;
import com.portal.service.ApplicationService;
import com.portal.service.InternshipService;
import com.portal.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/applications")
public class ApplicationRestController {

    private final ApplicationService applicationService;
    private final UserService userService;
    private final InternshipService internshipService;

    public ApplicationRestController(ApplicationService applicationService, UserService userService, InternshipService internshipService) {
        this.applicationService = applicationService;
        this.userService = userService;
        this.internshipService = internshipService;
    }

    @PostMapping
    public ResponseEntity<Application> applyForInternship(@RequestBody Map<String, Object> payload) {
        Long studentId = Long.valueOf(payload.get("studentId").toString());
        Long internshipId = Long.valueOf(payload.get("internshipId").toString());
        User student = userService.findById(studentId);
        Internship internship = internshipService.getInternshipById(internshipId);
        if (student == null || internship == null || !"STUDENT".equals(student.getRole())) {
            return ResponseEntity.badRequest().build();
        }
        Application application = new Application();
        application.setStudent(student);
        application.setInternship(internship);
        Application saved = applicationService.applyInternship(application);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/internship/{internshipId}")
    public ResponseEntity<List<Application>> getApplicationsByInternship(@PathVariable Long internshipId) {
        Internship internship = internshipService.getInternshipById(internshipId);
        if (internship == null) {
            return ResponseEntity.notFound().build();
        }
        List<Application> applications = applicationService.getApplicationsByInternship(internship);
        return ResponseEntity.ok(applications);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Application> updateApplicationStatus(@PathVariable Long id, @RequestParam String status) {
        Application application = applicationService.getApplicationById(id);
        if (application == null) {
            return ResponseEntity.notFound().build();
        }
        application.setStatus(status);
        Application saved = applicationService.applyInternship(application);
        return ResponseEntity.ok(saved);
    }
}