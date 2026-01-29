package com.iit.formation.service;

import com.iit.formation.entity.Formateur;
import java.util.List;

public interface FormateurService {
    Formateur save(Formateur f);
    Formateur findById(Long id);
    List<Formateur> findAll();
    void delete(Long id);
}
