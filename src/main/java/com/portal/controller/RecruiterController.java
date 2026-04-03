package com.portal.controller;

import com.portal.entity.Internship;
import com.portal.service.ApplicationService;
import com.portal.service.InternshipService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
public class RecruiterController {

    private final ApplicationService applicationService;
    private final InternshipService internshipService;

    public RecruiterController(ApplicationService applicationService, InternshipService internshipService) {
        this.applicationService = applicationService;
        this.internshipService = internshipService;
    }

    @GetMapping("/view-applicants/{internshipId}")
    public String viewApplicants(@PathVariable Long internshipId, Model model){

        Internship internship = internshipService.getInternshipById(internshipId);
        model.addAttribute("applications",
                internship != null ? applicationService.getApplicationsByInternship(internship) : List.of());

        return "view-applicants";
    }

}