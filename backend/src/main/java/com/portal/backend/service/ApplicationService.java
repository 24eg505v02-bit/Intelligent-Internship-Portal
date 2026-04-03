package com.portal.backend.service;

import com.portal.backend.entity.Application;
import com.portal.backend.entity.Internship;
import com.portal.backend.entity.User;
import com.portal.backend.repository.ApplicationRepository;
import com.portal.backend.dto.ApplicationDto;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final UserService userService;
    private final InternshipService internshipService;

    public Application applyForInternship(ApplicationDto dto) {
        User student = userService.getUserById(dto.getStudentId());
        Internship internship = internshipService.getInternshipById(dto.getInternshipId());

        Application application = new Application();
        application.setStudent(student);
        application.setInternship(internship);
        application.setStatus("PENDING");

        return applicationRepository.save(application);
    }

    public List<Application> getApplicationsByStudent(Long studentId) {
        return applicationRepository.findByStudentId(studentId);
    }

    public List<Application> getApplicationsByInternship(Long internshipId) {
        return applicationRepository.findByInternshipId(internshipId);
    }

    public Application updateApplicationStatus(Long id, String status) {
        Application app = applicationRepository.findById(id).orElseThrow(() -> new RuntimeException("Application not found"));
        app.setStatus(status);
        return applicationRepository.save(app);
    }
}
