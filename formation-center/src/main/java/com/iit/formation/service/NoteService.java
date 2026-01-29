package com.iit.formation.service;

import com.iit.formation.entity.Note;
import java.util.List;

public interface NoteService {
    Note save(Note n);
    Note findById(Long id);
    Note findByEtudiantAndCours(Long etudiantId, Long coursId);
    List<Note> findByCours(Long coursId);
    List<Note> findByEtudiant(Long etudiantId);
}
