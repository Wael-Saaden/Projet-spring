package com.iit.formation.service;

import com.iit.formation.entity.Note;
import com.iit.formation.repository.NoteRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class NoteServiceImpl implements NoteService {
    private final NoteRepository repo;
    public NoteServiceImpl(NoteRepository repo) { this.repo = repo; }

    @Override public Note save(Note n) { return repo.save(n); }
    @Override public Note findById(Long id) { return repo.findById(id).orElse(null); }
    @Override public Note findByEtudiantAndCours(Long etudiantId, Long coursId) {
        return repo.findByEtudiantIdAndCoursId(etudiantId, coursId).orElse(null);
    }
    @Override public List<Note> findByCours(Long coursId) { return repo.findByCoursId(coursId); }
    @Override public List<Note> findByEtudiant(Long etudiantId) { return repo.findByEtudiantId(etudiantId); }
}
