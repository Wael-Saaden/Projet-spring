package com.iit.formation.controller.web;

import com.iit.formation.entity.Cours;
import com.iit.formation.entity.Etudiant;
import com.iit.formation.repository.CoursRepository;
import com.iit.formation.repository.EtudiantRepository;
import com.iit.formation.service.ReportingService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/dashboard")
public class ReportingWebController {

    private final ReportingService reportingService;
    private final EtudiantRepository etuRepo;
    private final CoursRepository coursRepo;

    public ReportingWebController(ReportingService reportingService,
                                  EtudiantRepository etuRepo,
                                  CoursRepository coursRepo) {
        this.reportingService = reportingService;
        this.etuRepo = etuRepo;
        this.coursRepo = coursRepo;
    }

    @GetMapping
    public String showDashboard(@RequestParam(required = false) Long etudiantId,
                                @RequestParam(required = false) Long coursId,
                                Model model) {

        model.addAttribute("etudiants", etuRepo.findAll());
        model.addAttribute("coursList", coursRepo.findAll());
        model.addAttribute("topCours", reportingService.topCoursLesPlusSuivis(5));

        if (etudiantId != null) {
            Etudiant e = etuRepo.findById(etudiantId).orElse(null);
            model.addAttribute("selectedEtudiant", e);
            if (e != null) {
                double moy = reportingService.calculerMoyenneEtudiant(etudiantId);
                model.addAttribute("moyenneEtudiant", moy);
            }
        }

        if (coursId != null) {
            Cours c = coursRepo.findById(coursId).orElse(null);
            model.addAttribute("selectedCours", c);
            if (c != null) {
                double taux = reportingService.calculerTauxReussiteCours(coursId, 10.0);
                model.addAttribute("tauxReussite", taux);
            }
        }

        return "dashboard";
    }
}
