package com.iit.formation.service;

import com.iit.formation.entity.Etudiant;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface EtudiantService {
    Etudiant save(Etudiant e);
    Page<Etudiant> list(Pageable pageable);
    void delete(Long id);
}
