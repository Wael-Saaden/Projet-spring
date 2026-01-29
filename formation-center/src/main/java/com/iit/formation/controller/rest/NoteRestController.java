package com.iit.formation.controller.rest;

import com.iit.formation.entity.Cours;
import com.iit.formation.entity.Etudiant;
import com.iit.formation.entity.Note;
import com.iit.formation.repository.CoursRepository;
import com.iit.formation.repository.EtudiantRepository;
import com.iit.formation.repository.NoteRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notes")
public class NoteRestController {

    private final NoteRepository noteRepo;
    private final EtudiantRepository etuRepo;
    private final CoursRepository coursRepo;

    public NoteRestController(NoteRepository noteRepo,
                              EtudiantRepository etuRepo,
                              CoursRepository coursRepo) {
        this.noteRepo = noteRepo;
        this.etuRepo = etuRepo;
        this.coursRepo = coursRepo;
    }

    // GET /api/notes
    @GetMapping
    public List<Note> getAll() {
        return noteRepo.findAll();
    }

    // GET /api/notes/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Note> getById(@PathVariable Long id) {
        return noteRepo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET /api/notes/by-etudiant/1
    @GetMapping("/by-etudiant/{etudiantId}")
    public List<Note> getByEtudiant(@PathVariable Long etudiantId) {
        return noteRepo.findByEtudiantId(etudiantId);
    }

    // GET /api/notes/by-cours/1
    @GetMapping("/by-cours/{coursId}")
    public List<Note> getByCours(@PathVariable Long coursId) {
        return noteRepo.findByCoursId(coursId);
    }

    // POST /api/notes?etudiantId=1&coursId=1
    @PostMapping
    public ResponseEntity<Note> create(@RequestParam Long etudiantId,
                                       @RequestParam Long coursId,
                                       @RequestParam Double valeur) {

        Etudiant e = etuRepo.findById(etudiantId)
                .orElseThrow(() -> new IllegalArgumentException("Etudiant introuvable"));
        Cours c = coursRepo.findById(coursId)
                .orElseThrow(() -> new IllegalArgumentException("Cours introuvable"));

        Note note = new Note();
        note.setEtudiant(e);
        note.setCours(c);
        note.setValeur(valeur);

        return ResponseEntity.ok(noteRepo.save(note));
    }

    // PUT /api/notes/{id}?valeur=17.5
    @PutMapping("/{id}")
    public ResponseEntity<Note> update(@PathVariable Long id,
                                       @RequestParam Double valeur) {
        return noteRepo.findById(id)
                .map(n -> {
                    n.setValeur(valeur);
                    return ResponseEntity.ok(noteRepo.save(n));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE /api/notes/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!noteRepo.existsById(id)) return ResponseEntity.notFound().build();
        noteRepo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
