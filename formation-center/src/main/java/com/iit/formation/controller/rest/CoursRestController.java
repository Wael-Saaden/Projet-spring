package com.iit.formation.controller.rest;

import com.iit.formation.entity.Cours;
import com.iit.formation.entity.Formateur;
import com.iit.formation.repository.CoursRepository;
import com.iit.formation.repository.FormateurRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cours")
public class CoursRestController {

    private final CoursRepository coursRepo;
    private final FormateurRepository formateurRepo;

    public CoursRestController(CoursRepository coursRepo, FormateurRepository formateurRepo) {
        this.coursRepo = coursRepo;
        this.formateurRepo = formateurRepo;
    }

    // GET /api/cours
    @GetMapping
    public List<Cours> getAll() {
        return coursRepo.findAll();
    }

    // GET /api/cours/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Cours> getById(@PathVariable Long id) {
        return coursRepo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST /api/cours?formateurId=1
    @PostMapping
    public ResponseEntity<Cours> create(@RequestBody Cours cours,
                                        @RequestParam(required = false) Long formateurId) {

        if (formateurId != null) {
            Formateur f = formateurRepo.findById(formateurId)
                    .orElseThrow(() -> new IllegalArgumentException("Formateur introuvable"));
            cours.setFormateur(f);
        }
        return ResponseEntity.ok(coursRepo.save(cours));
    }

    // PUT /api/cours/{id}?formateurId=1
    @PutMapping("/{id}")
    public ResponseEntity<Cours> update(@PathVariable Long id,
                                        @RequestBody Cours data,
                                        @RequestParam(required = false) Long formateurId) {
        return coursRepo.findById(id)
                .map(c -> {
                    c.setCode(data.getCode());
                    c.setTitre(data.getTitre());
                    c.setDescription(data.getDescription());

                    if (formateurId != null) {
                        Formateur f = formateurRepo.findById(formateurId)
                                .orElseThrow(() -> new IllegalArgumentException("Formateur introuvable"));
                        c.setFormateur(f);
                    }

                    return ResponseEntity.ok(coursRepo.save(c));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE /api/cours/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!coursRepo.existsById(id)) return ResponseEntity.notFound().build();
        coursRepo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
