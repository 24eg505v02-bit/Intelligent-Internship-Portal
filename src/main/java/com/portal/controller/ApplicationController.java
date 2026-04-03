package com.portal.controller;

import com.portal.entity.Application;
import com.portal.entity.Internship;
import com.portal.entity.User;
import com.portal.service.ApplicationService;
import com.portal.service.InternshipService;
import com.portal.service.UserService;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

@Controller
public class ApplicationController {

    private final ApplicationService applicationService;
    private final InternshipService internshipService;
    private final UserService userService;

    public ApplicationController(ApplicationService applicationService, InternshipService internshipService, UserService userService) {
        this.applicationService = applicationService;
        this.internshipService = internshipService;
        this.userService = userService;
    }

    @PostMapping("/apply")
    public String applyInternship(@RequestParam Long internshipId){

        Application application = new Application();

        Internship internship = internshipService.getInternshipById(internshipId);
        User student = userService.findById(1L); // demo student id

        application.setInternship(internship);
        application.setStudent(student);

        applicationService.applyInternship(application);

        return "redirect:/internships";
    }

}