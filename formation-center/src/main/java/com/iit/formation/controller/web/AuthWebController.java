package com.iit.formation.controller.web;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class AuthWebController {

    // Page LOGIN
    @GetMapping("/login")
    public String login() {
        return "login"; // templates/login.html
    }

    // Page publique
    @GetMapping("/index")
    public String index() {
        return "index"; // templates/index.html
    }

    // Racine → index
    @GetMapping("/")
    public String root() {
        return "redirect:/index";
    }
}
