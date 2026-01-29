package com.iit.formation.repository;

import com.iit.formation.entity.SeanceCours;
import com.iit.formation.entity.Formateur;
import com.iit.formation.entity.Etudiant;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface SeanceCoursRepository extends JpaRepository<SeanceCours, Long> {

    // Séances d’un formateur à une date
    List<SeanceCours> findByFormateurAndDate(Formateur formateur, LocalDate date);

    // Séances d’un étudiant à une date
    List<SeanceCours> findByEtudiantsContainingAndDate(Etudiant etudiant, LocalDate date);

    // Pour emploi du temps complet
    List<SeanceCours> findByFormateur(Formateur formateur);
    List<SeanceCours> findByEtudiantsContaining(Etudiant etudiant);
}
