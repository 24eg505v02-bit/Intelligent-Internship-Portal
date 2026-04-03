package com.portal.backend.controller;

import com.portal.backend.entity.Internship;
import com.portal.backend.dto.InternshipDto;
import com.portal.backend.service.InternshipService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/internships")
@RequiredArgsConstructor
public class InternshipController {

    private final InternshipService internshipService;

    @PostMapping
    public ResponseEntity<Internship> createInternship(@RequestBody InternshipDto request) {
        return ResponseEntity.ok(internshipService.createInternship(request));
    }

    @GetMapping
    public ResponseEntity<List<Internship>> getAllInternships() {
        return ResponseEntity.ok(internshipService.getAllInternships());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Internship> getInternshipById(@PathVariable Long id) {
        return ResponseEntity.ok(internshipService.getInternshipById(id));
    }

    @GetMapping("/recruiter/{recruiterId}")
    public ResponseEntity<List<Internship>> getInternshipsByRecruiter(@PathVariable Long recruiterId) {
        return ResponseEntity.ok(internshipService.getInternshipsByRecruiter(recruiterId));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Internship>> searchInternships(@RequestParam String keyword) {
        return ResponseEntity.ok(internshipService.searchInternships(keyword));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteInternship(@PathVariable Long id) {
        internshipService.deleteInternship(id);
        return ResponseEntity.noContent().build();
    }
}
