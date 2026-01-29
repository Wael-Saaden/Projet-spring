package com.iit.formation.repository;

import com.iit.formation.entity.Inscription;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface InscriptionRepository extends JpaRepository<Inscription, Long> {
    List<Inscription> findByCoursId(Long coursId);
    List<Inscription> findByEtudiantId(Long etudiantId);
    Optional<Inscription> findByEtudiantIdAndCoursId(Long etudiantId, Long coursId);
    long countByCoursId(Long coursId);
    
    

}
