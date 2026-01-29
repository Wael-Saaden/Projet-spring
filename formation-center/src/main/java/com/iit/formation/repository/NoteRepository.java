package com.iit.formation.repository;

import com.iit.formation.entity.Note;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.List;

public interface NoteRepository extends JpaRepository<Note, Long> {
    Optional<Note> findByEtudiantIdAndCoursId(Long etudiantId, Long coursId);
    List<Note> findByCoursId(Long coursId);
    List<Note> findByEtudiantId(Long etudiantId);
}
