package com.iit.formation.controller.web;

import com.iit.formation.entity.Formateur;
import com.iit.formation.repository.FormateurRepository;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/formateurs")
public class FormateurWebController {

    private final FormateurRepository repo;

    public FormateurWebController(FormateurRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public String list(Model model) {
        model.addAttribute("formateurs", repo.findAll());
        return "formateurs/list";
    }

    @GetMapping("/new")
    public String showCreateForm(Model model) {
        model.addAttribute("formateur", new Formateur());
        return "formateurs/form";
    }

    @PostMapping("/save")
    public String save(@ModelAttribute Formateur formateur) {
        repo.save(formateur);
        return "redirect:/formateurs";
    }

    @GetMapping("/edit/{id}")
    public String showEditForm(@PathVariable Long id, Model model) {
        Formateur f = repo.findById(id).orElseThrow();
        model.addAttribute("formateur", f);
        return "formateurs/form";
    }

    @GetMapping("/delete/{id}")
    public String delete(@PathVariable Long id) {
        repo.deleteById(id);
        return "redirect:/formateurs";
    }
}
