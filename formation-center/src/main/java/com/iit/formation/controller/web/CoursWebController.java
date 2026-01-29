package com.iit.formation.controller.web;

import com.iit.formation.entity.Cours;
import com.iit.formation.entity.Formateur;
import com.iit.formation.repository.CoursRepository;
import com.iit.formation.repository.FormateurRepository;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/cours")
public class CoursWebController {

    private final CoursRepository coursRepo;
    private final FormateurRepository formateurRepo;

    public CoursWebController(CoursRepository coursRepo, FormateurRepository formateurRepo) {
        this.coursRepo = coursRepo;
        this.formateurRepo = formateurRepo;
    }

    @GetMapping
    public String list(Model model) {
        model.addAttribute("coursList", coursRepo.findAll());
        return "cours/list";
    }

    @GetMapping("/new")
    public String showCreateForm(Model model) {
        model.addAttribute("cours", new Cours());
        model.addAttribute("formateurs", formateurRepo.findAll());
        return "cours/form";
    }

    @GetMapping("/edit/{id}")
    public String showEditForm(@PathVariable Long id, Model model) {
        Cours c = coursRepo.findById(id).orElseThrow();
        model.addAttribute("cours", c);
        model.addAttribute("formateurs", formateurRepo.findAll());
        return "cours/form";
    }

    @PostMapping("/save")
    public String save(@ModelAttribute Cours cours) {

        // Si un formateur a été choisi dans le formulaire
        if (cours.getFormateur() != null && cours.getFormateur().getId() != null) {
            Formateur f = formateurRepo.findById(cours.getFormateur().getId())
                    .orElseThrow();
            cours.setFormateur(f);
        } else {
            cours.setFormateur(null);
        }

        coursRepo.save(cours);
        return "redirect:/cours";
    }


    @GetMapping("/delete/{id}")
    public String delete(@PathVariable Long id) {
        coursRepo.deleteById(id);
        return "redirect:/cours";
    }
}
