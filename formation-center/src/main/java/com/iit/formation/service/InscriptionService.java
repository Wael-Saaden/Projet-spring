package com.iit.formation.service;

import com.iit.formation.entity.Inscription;
import java.util.List;

public interface InscriptionService {
    Inscription create(Long etudiantId, Long coursId);
    List<Inscription> findByCours(Long coursId);
    List<Inscription> findByEtudiant(Long etudiantId);
    void delete(Long id);
}
