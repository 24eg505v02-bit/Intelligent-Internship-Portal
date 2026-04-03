package com.portal.backend.service;

import com.portal.backend.entity.Internship;
import com.portal.backend.entity.User;
import com.portal.backend.repository.InternshipRepository;
import com.portal.backend.dto.InternshipDto;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class InternshipService {

    private final InternshipRepository internshipRepository;
    private final UserService userService;

    public Internship createInternship(InternshipDto dto) {
        User recruiter = userService.getUserById(dto.getRecruiterId());
        
        Internship internship = new Internship();
        internship.setTitle(dto.getTitle());
        internship.setCompany(dto.getCompany());
        internship.setLocation(dto.getLocation());
        internship.setSalary(dto.getSalary());
        internship.setDescription(dto.getDescription());
        internship.setRecruiter(recruiter);

        return internshipRepository.save(internship);
    }

    public List<Internship> getAllInternships() {
        return internshipRepository.findAll();
    }

    public Internship getInternshipById(Long id) {
        return internshipRepository.findById(id).orElseThrow(() -> new RuntimeException("Internship not found"));
    }

    public List<Internship> getInternshipsByRecruiter(Long recruiterId) {
        return internshipRepository.findByRecruiterId(recruiterId);
    }
    
    public List<Internship> searchInternships(String keyword) {
        return internshipRepository.findByLocationContainingIgnoreCaseOrTitleContainingIgnoreCase(keyword, keyword);
    }

    public void deleteInternship(Long id) {
        internshipRepository.deleteById(id);
    }
}
