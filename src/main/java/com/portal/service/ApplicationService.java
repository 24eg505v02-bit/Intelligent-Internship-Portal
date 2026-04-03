package com.portal.service;

import com.portal.entity.Application;
import com.portal.entity.Internship;
import com.portal.entity.User;
import com.portal.repository.ApplicationRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;

    public ApplicationService(ApplicationRepository applicationRepository) {
        this.applicationRepository = applicationRepository;
    }

    public Application applyInternship(Application application){
        return applicationRepository.save(application);
    }

    public List<Application> getApplicationsByInternship(Internship internship){
        return applicationRepository.findByInternship(internship);
    }

    public List<Application> getApplicationsByStudent(User student) {
        return applicationRepository.findByStudent(student);
    }

    public Application getApplicationById(Long id) {
        return applicationRepository.findById(id).orElse(null);
    }

}