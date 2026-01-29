package com.iit.formation.controller.web;

import com.iit.formation.entity.Cours;
import com.iit.formation.entity.Etudiant;
import com.iit.formation.entity.Inscription;
import com.iit.formation.repository.CoursRepository;
import com.iit.formation.repository.EtudiantRepository;
import com.iit.formation.repository.InscriptionRepository;
import com.iit.formation.service.InscriptionService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@Controller
@RequestMapping("/inscriptions")
public class InscriptionWebController {

    private final InscriptionRepository inscriptionRepo;
    private final EtudiantRepository etudiantRepo;
    private final CoursRepository coursRepo;
    private final InscriptionService inscriptionService;

    public InscriptionWebController(InscriptionRepository inscriptionRepo,
                                    EtudiantRepository etudiantRepo,
                                    CoursRepository coursRepo,
                                    InscriptionService inscriptionService) {
        this.inscriptionRepo = inscriptionRepo;
        this.etudiantRepo = etudiantRepo;
        this.coursRepo = coursRepo;
        this.inscriptionService = inscriptionService;
    }

    @GetMapping
    public String list(Model model) {
        model.addAttribute("inscriptions", inscriptionRepo.findAll());
        return "inscriptions/list";
    }

    @GetMapping("/new")
    public String showCreateForm(Model model) {
        model.addAttribute("etudiants", etudiantRepo.findAll());
        model.addAttribute("cours", coursRepo.findAll()); // ⚠ c’est ce qui alimente le select cours
        return "inscriptions/form";
    }

    @PostMapping("/save")
    public String save(@RequestParam Long etudiantId,
                       @RequestParam Long coursId,
                       @RequestParam(required = false) String dateInscription) {

        // Inscription via le service (avec contrôle doublon, etc.)
        Inscription ins = inscriptionService.create(etudiantId, coursId);

        // Si tu veux vraiment utiliser la date saisie au lieu de LocalDate.now()
        if (dateInscription != null && !dateInscription.isBlank()) {
            ins.setDateInscription(LocalDate.parse(dateInscription));
            inscriptionRepo.save(ins);
        }

        return "redirect:/inscriptions";
    }

    @GetMapping("/delete/{id}")
    public String delete(@PathVariable Long id) {
        inscriptionRepo.deleteById(id);
        return "redirect:/inscriptions";
    }
}
