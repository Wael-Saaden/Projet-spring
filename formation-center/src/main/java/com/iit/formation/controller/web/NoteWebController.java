package com.iit.formation.controller.web;

import com.iit.formation.entity.Note;
import com.iit.formation.entity.Cours;
import com.iit.formation.entity.Etudiant;
import com.iit.formation.repository.NoteRepository;
import com.iit.formation.repository.CoursRepository;
import com.iit.formation.repository.EtudiantRepository;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/notes")
public class NoteWebController {

    private final NoteRepository noteRepo;
    private final EtudiantRepository etudiantRepo;
    private final CoursRepository coursRepo;

    public NoteWebController(NoteRepository noteRepo,
                             EtudiantRepository etudiantRepo,
                             CoursRepository coursRepo) {
        this.noteRepo = noteRepo;
        this.etudiantRepo = etudiantRepo;
        this.coursRepo = coursRepo;
    }

    @GetMapping
    public String list(Model model) {
        model.addAttribute("notes", noteRepo.findAll());
        return "notes/list";
    }

    @GetMapping("/new")
    public String showCreateForm(Model model) {
        model.addAttribute("note", new Note());
        model.addAttribute("etudiants", etudiantRepo.findAll());
        model.addAttribute("coursList", coursRepo.findAll());
        return "notes/form";
    }

    @PostMapping("/save")
    public String save(@RequestParam Long etudiantId,
                       @RequestParam Long coursId,
                       @RequestParam Double valeur) {

        Etudiant e = etudiantRepo.findById(etudiantId).orElseThrow();
        Cours c = coursRepo.findById(coursId).orElseThrow();

        Note n = new Note();
        n.setEtudiant(e);
        n.setCours(c);
        n.setValeur(valeur);

        noteRepo.save(n);

        return "redirect:/notes";
    }
}
