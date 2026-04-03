package com.portal.service;

import com.portal.entity.Internship;
import com.portal.entity.User;
import com.portal.repository.InternshipRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InternshipService {

    private final InternshipRepository internshipRepository;

    public InternshipService(InternshipRepository internshipRepository) {
        this.internshipRepository = internshipRepository;
    }

    public Internship saveInternship(Internship internship){
        return internshipRepository.save(internship);
    }

    public List<Internship> getAllInternships(){
        return internshipRepository.findAll();
    }

    public List<Internship> getInternshipsByRecruiter(User recruiter) {
        return internshipRepository.findByRecruiter(recruiter);
    }

    public Internship getInternshipById(Long id) {
        return internshipRepository.findById(id).orElse(null);
    }

    public void deleteInternship(Long id) {
        internshipRepository.deleteById(id);
    }

    public List<Internship> searchInternships(String keyword) {
        // Simple search by title or location
        return internshipRepository.findAll().stream()
                .filter(i -> i.getTitle().toLowerCase().contains(keyword.toLowerCase()) ||
                             i.getLocation().toLowerCase().contains(keyword.toLowerCase()))
                .toList();
    }
}