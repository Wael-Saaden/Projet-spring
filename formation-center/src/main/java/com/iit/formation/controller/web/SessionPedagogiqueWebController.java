package com.iit.formation.controller.web;

import com.iit.formation.entity.SessionPedagogique;
import com.iit.formation.repository.SessionPedagogiqueRepository;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@Controller
@RequestMapping("/sessions")
public class SessionPedagogiqueWebController {

    private final SessionPedagogiqueRepository repo;

    public SessionPedagogiqueWebController(SessionPedagogiqueRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public String list(Model model) {
        model.addAttribute("sessions", repo.findAll());
        return "sessions/list";
    }

    @GetMapping("/new")
    public String showForm(Model model) {
        model.addAttribute("session", new SessionPedagogique());
        return "sessions/form";
    }

    @PostMapping("/save")
    public String save(@RequestParam String nom,
                       @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateDebut,
                       @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateFin) {

        SessionPedagogique s = new SessionPedagogique();
        s.setNom(nom);
        s.setDateDebut(dateDebut);
        s.setDateFin(dateFin);
        repo.save(s);

        return "redirect:/sessions";
    }

    @GetMapping("/edit/{id}")
    public String edit(@PathVariable Long id, Model model) {
        SessionPedagogique s = repo.findById(id).orElseThrow();
        model.addAttribute("session", s);
        return "sessions/form";
    }

    @PostMapping("/update/{id}")
    public String update(@PathVariable Long id,
                         @RequestParam String nom,
                         @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateDebut,
                         @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateFin) {

        SessionPedagogique s = repo.findById(id).orElseThrow();
        s.setNom(nom);
        s.setDateDebut(dateDebut);
        s.setDateFin(dateFin);
        repo.save(s);

        return "redirect:/sessions";
    }

    @GetMapping("/delete/{id}")
    public String delete(@PathVariable Long id) {
        repo.deleteById(id);
        return "redirect:/sessions";
    }
}
