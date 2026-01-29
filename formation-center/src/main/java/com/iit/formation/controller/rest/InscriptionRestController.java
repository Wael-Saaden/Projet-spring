package com.iit.formation.controller.rest;

import com.iit.formation.entity.Cours;
import com.iit.formation.entity.Etudiant;
import com.iit.formation.entity.Inscription;
import com.iit.formation.repository.CoursRepository;
import com.iit.formation.repository.EtudiantRepository;
import com.iit.formation.repository.InscriptionRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/inscriptions")
public class InscriptionRestController {

    private final InscriptionRepository insRepo;
    private final EtudiantRepository etuRepo;
    private final CoursRepository coursRepo;

    public InscriptionRestController(InscriptionRepository insRepo,
                                     EtudiantRepository etuRepo,
                                     CoursRepository coursRepo) {
        this.insRepo = insRepo;
        this.etuRepo = etuRepo;
        this.coursRepo = coursRepo;
    }

    // GET /api/inscriptions
    @GetMapping
    public List<Inscription> getAll() {
        return insRepo.findAll();
    }

    // GET /api/inscriptions/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Inscription> getById(@PathVariable Long id) {
        return insRepo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET /api/inscriptions/by-etudiant/1
    @GetMapping("/by-etudiant/{etudiantId}")
    public List<Inscription> getByEtudiant(@PathVariable Long etudiantId) {
        return insRepo.findByEtudiantId(etudiantId);
    }

    // GET /api/inscriptions/by-cours/1
    @GetMapping("/by-cours/{coursId}")
    public List<Inscription> getByCours(@PathVariable Long coursId) {
        return insRepo.findByCoursId(coursId);
    }

    // POST /api/inscriptions?etudiantId=1&coursId=1
    @PostMapping
    public ResponseEntity<Inscription> create(@RequestParam Long etudiantId,
                                              @RequestParam Long coursId) {

        Etudiant e = etuRepo.findById(etudiantId)
                .orElseThrow(() -> new IllegalArgumentException("Etudiant introuvable"));
        Cours c = coursRepo.findById(coursId)
                .orElseThrow(() -> new IllegalArgumentException("Cours introuvable"));

        // empêcher doublon
        if (insRepo.findByEtudiantIdAndCoursId(etudiantId, coursId).isPresent()) {
            return ResponseEntity.badRequest().build();
        }

        Inscription ins = new Inscription();
        ins.setEtudiant(e);
        ins.setCours(c);
        ins.setDateInscription(LocalDate.now());

        return ResponseEntity.ok(insRepo.save(ins));
    }

    // DELETE /api/inscriptions/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!insRepo.existsById(id)) return ResponseEntity.notFound().build();
        insRepo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
