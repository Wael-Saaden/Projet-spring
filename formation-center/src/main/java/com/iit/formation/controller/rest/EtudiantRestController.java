package com.iit.formation.controller.rest;

import com.iit.formation.entity.Etudiant;
import com.iit.formation.repository.EtudiantRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/etudiants")
public class EtudiantRestController {

    private final EtudiantRepository repo;

    public EtudiantRestController(EtudiantRepository repo) {
        this.repo = repo;
    }

    // GET /api/etudiants
    @GetMapping
    public List<Etudiant> getAll() {
        return repo.findAll();
    }

    // GET /api/etudiants/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Etudiant> getById(@PathVariable Long id) {
        return repo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST /api/etudiants
    @PostMapping
    public ResponseEntity<Etudiant> create(@RequestBody Etudiant etudiant) {
        return ResponseEntity.ok(repo.save(etudiant));
    }

    // PUT /api/etudiants/{id}
    @PutMapping("/{id}")
    public ResponseEntity<Etudiant> update(@PathVariable Long id,
                                           @RequestBody Etudiant data) {
        return repo.findById(id)
                .map(e -> {
                    e.setNom(data.getNom());
                    e.setEmail(data.getEmail());
                    return ResponseEntity.ok(repo.save(e));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE /api/etudiants/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
