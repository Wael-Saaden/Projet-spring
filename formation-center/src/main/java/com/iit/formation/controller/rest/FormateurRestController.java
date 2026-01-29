package com.iit.formation.controller.rest;

import com.iit.formation.entity.Formateur;
import com.iit.formation.repository.FormateurRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/formateurs")
public class FormateurRestController {

    private final FormateurRepository repo;

    public FormateurRestController(FormateurRepository repo) {
        this.repo = repo;
    }

    // GET /api/formateurs
    @GetMapping
    public List<Formateur> getAll() {
        return repo.findAll();
    }

    // GET /api/formateurs/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Formateur> getById(@PathVariable Long id) {
        return repo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST /api/formateurs
    @PostMapping
    public ResponseEntity<Formateur> create(@RequestBody Formateur formateur) {
        Formateur saved = repo.save(formateur);
        return ResponseEntity.ok(saved);
    }

    // PUT /api/formateurs/{id}
    @PutMapping("/{id}")
    public ResponseEntity<Formateur> update(@PathVariable Long id,
                                            @RequestBody Formateur data) {
        return repo.findById(id)
                .map(f -> {
                    f.setNom(data.getNom());
                    f.setSpecialite(data.getSpecialite());
                    f.setEmail(data.getEmail());
                    return ResponseEntity.ok(repo.save(f));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE /api/formateurs/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
