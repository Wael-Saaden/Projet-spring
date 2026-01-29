package com.iit.formation.controller.web;

import com.iit.formation.entity.*;
import com.iit.formation.repository.*;
import com.iit.formation.service.PlanningConflictException;
import com.iit.formation.service.SeanceCoursService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Controller
@RequestMapping
public class SeanceCoursWebController {

    private final SeanceCoursRepository seanceRepo;
    private final CoursRepository coursRepo;
    private final FormateurRepository formateurRepo;
    private final EtudiantRepository etudiantRepo;
    private final SeanceCoursService seanceService;

    public SeanceCoursWebController(SeanceCoursRepository seanceRepo,
                                    CoursRepository coursRepo,
                                    FormateurRepository formateurRepo,
                                    EtudiantRepository etudiantRepo,
                                    SeanceCoursService seanceService) {
        this.seanceRepo = seanceRepo;
        this.coursRepo = coursRepo;
        this.formateurRepo = formateurRepo;
        this.etudiantRepo = etudiantRepo;
        this.seanceService = seanceService;
    }

    // ======= CRUD basique pour les séances =======

    @GetMapping("/seances")
    public String listSeances(Model model) {
        model.addAttribute("seances", seanceRepo.findAll());
        return "seances/list";
    }

    @GetMapping("/seances/new")
    public String showCreateForm(Model model) {
        model.addAttribute("coursList", coursRepo.findAll());
        model.addAttribute("formateurs", formateurRepo.findAll());
        model.addAttribute("etudiants", etudiantRepo.findAll());
        model.addAttribute("errorMessage", null);
        return "seances/form";
    }

    @PostMapping("/seances/save")
    public String saveSeance(
            @RequestParam Long coursId,
            @RequestParam Long formateurId,
            @RequestParam("etudiantsIds") List<Long> etudiantsIds,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam @DateTimeFormat(pattern = "HH:mm") LocalTime heureDebut,
            @RequestParam @DateTimeFormat(pattern = "HH:mm") LocalTime heureFin,
            @RequestParam String salle,
            Model model
    ) {
        try {
            Set<Long> etuIds = new HashSet<>(etudiantsIds);
            seanceService.creerSeance(coursId, formateurId, etuIds, date, heureDebut, heureFin, salle);
            return "redirect:/seances";
        } catch (PlanningConflictException ex) {
            // On renvoie le formulaire avec un message d'erreur
            model.addAttribute("coursList", coursRepo.findAll());
            model.addAttribute("formateurs", formateurRepo.findAll());
            model.addAttribute("etudiants", etudiantRepo.findAll());
            model.addAttribute("errorMessage", ex.getMessage());
            return "seances/form";
        }
    }

    @GetMapping("/seances/delete/{id}")
    public String deleteSeance(@PathVariable Long id) {
        seanceRepo.deleteById(id);
        return "redirect:/seances";
    }

    // ======= Emploi du temps étudiant =======

    @GetMapping("/emploi-du-temps/etudiant/{id}")
    public String emploiEtudiant(@PathVariable Long id, Model model) {
        Etudiant etu = etudiantRepo.findById(id).orElseThrow();
        List<SeanceCours> seances = seanceRepo.findByEtudiantsContaining(etu);

        model.addAttribute("etudiant", etu);
        model.addAttribute("seances", seances);
        return "planning/edt-etudiant";
    }

    // ======= Emploi du temps formateur =======

    @GetMapping("/emploi-du-temps/formateur/{id}")
    public String emploiFormateur(@PathVariable Long id, Model model) {
        Formateur f = formateurRepo.findById(id).orElseThrow();
        List<SeanceCours> seances = seanceRepo.findByFormateur(f);

        model.addAttribute("formateur", f);
        model.addAttribute("seances", seances);
        return "planning/edt-formateur";
    }
}
