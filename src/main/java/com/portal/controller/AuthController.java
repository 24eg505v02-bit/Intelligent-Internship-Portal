package com.portal.controller;

import com.portal.entity.User;
import com.portal.service.UserService;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

@Controller
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService){
        this.userService = userService;
    }

    @GetMapping("/login")
    public String loginPage(){
        return "login";
    }

    @GetMapping("/register")
    public String registerPage(){
        return "register";
    }

    @PostMapping("/registerUser")
    public String registerUser(User user){

        userService.registerUser(user);

        return "redirect:/login";
    }

    @PostMapping("/loginUser")
    public String loginUser(@RequestParam String email,
                            @RequestParam String password){

        User user = userService.findByEmail(email);

        if(user != null && user.getPassword().equals(password)){

            if(user.getRole().equals("STUDENT")){
                return "student-dashboard";
            }

            if(user.getRole().equals("RECRUITER")){
                return "recruiter-dashboard";
            }

        }

        return "login";
    }

}