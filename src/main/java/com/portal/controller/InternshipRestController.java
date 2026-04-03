package com.portal.controller;

import com.portal.entity.Internship;
import com.portal.entity.User;
import com.portal.service.InternshipService;
import com.portal.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Map;

@RestController
@RequestMapping("/api/internships")
public class InternshipRestController {

    private final InternshipService internshipService;
    private final UserService userService;

    public InternshipRestController(InternshipService internshipService, UserService userService) {
        this.internshipService = internshipService;
        this.userService = userService;
    }

    @PostMapping
    public ResponseEntity<Internship> createInternship(@RequestBody Map<String, Object> payload) {
        Long recruiterId = Long.valueOf(payload.get("recruiterId").toString());
        User recruiter = userService.findById(recruiterId);
        if (recruiter == null || !"RECRUITER".equals(recruiter.getRole())) {
            return ResponseEntity.badRequest().build();
        }
        Internship internship = new Internship();
        internship.setTitle((String) payload.get("title"));
        internship.setCompany((String) payload.get("company"));
        internship.setLocation((String) payload.get("location"));
        internship.setSalary((String) payload.get("salary"));
        internship.setDescription((String) payload.get("description"));
        internship.setRecruiter(recruiter);
        Internship saved = internshipService.saveInternship(internship);
        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public ResponseEntity<List<Internship>> getAllInternships() {
        List<Internship> internships = internshipService.getAllInternships();
        return ResponseEntity.ok(internships);
    }

    @GetMapping("/recruiter/{recruiterId}")
    public ResponseEntity<List<Internship>> getInternshipsByRecruiter(@PathVariable Long recruiterId) {
        User recruiter = userService.findById(recruiterId);
        if (recruiter == null) {
            return ResponseEntity.notFound().build();
        }
        List<Internship> internships = internshipService.getInternshipsByRecruiter(recruiter);
        return ResponseEntity.ok(internships);
    }

    @GetMapping("/search")
    public ResponseEntity<List<Internship>> searchInternships(@RequestParam String keyword) {
        List<Internship> internships = internshipService.searchInternships(keyword);
        return ResponseEntity.ok(internships);
    }
}