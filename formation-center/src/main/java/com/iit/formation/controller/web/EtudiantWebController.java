package com.iit.formation.controller.web;

import com.iit.formation.entity.Etudiant;
import com.iit.formation.repository.EtudiantRepository;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/etudiants")
public class EtudiantWebController {

    private final EtudiantRepository repo;

    public EtudiantWebController(EtudiantRepository repo) {
        this.repo = repo;
    }

    // LISTE
    @GetMapping
    public String list(Model model) {
        model.addAttribute("etudiants", repo.findAll());
        return "etudiants/list";
    }

    // FORMULAIRE AJOUT
    @GetMapping("/new")
    public String showCreateForm(Model model) {
        model.addAttribute("etudiant", new Etudiant());
        return "etudiants/form";
    }

    // ENREGISTRER (création ou modification)
    @PostMapping("/save")
    public String save(@ModelAttribute Etudiant etudiant) {
        repo.save(etudiant);
        return "redirect:/etudiants";
    }

    // FORMULAIRE EDIT
    @GetMapping("/edit/{id}")
    public String showEditForm(@PathVariable Long id, Model model) {
        Etudiant e = repo.findById(id).orElseThrow();
        model.addAttribute("etudiant", e);
        return "etudiants/form";
    }

    // SUPPRESSION
    @GetMapping("/delete/{id}")
    public String delete(@PathVariable Long id) {
        repo.deleteById(id);
        return "redirect:/etudiants";
    }
}
