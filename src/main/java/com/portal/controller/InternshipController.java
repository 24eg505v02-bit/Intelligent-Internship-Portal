package com.portal.controller;

import com.portal.entity.Internship;
import com.portal.service.InternshipService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
public class InternshipController {

    private final InternshipService internshipService;

    public InternshipController(InternshipService internshipService) {
        this.internshipService = internshipService;
    }

    @GetMapping("/post-internship")
    public String postPage(){
        return "post-internship";
    }

    @PostMapping("/saveInternship")
    public String saveInternship(Internship internship){

        internshipService.saveInternship(internship);

        return "redirect:/internships";
    }

    @GetMapping("/internships")
    public String viewInternships(Model model){

        model.addAttribute("internships",
                internshipService.getAllInternships());

        return "internships";
    }

}