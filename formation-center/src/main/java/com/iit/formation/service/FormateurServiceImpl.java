package com.iit.formation.service;

import com.iit.formation.entity.Formateur;
import com.iit.formation.repository.FormateurRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class FormateurServiceImpl implements FormateurService {
    private final FormateurRepository repo;
    public FormateurServiceImpl(FormateurRepository repo) { this.repo = repo; }

    @Override public Formateur save(Formateur f) { return repo.save(f); }
    @Override public Formateur findById(Long id) { return repo.findById(id).orElse(null); }
    @Override public List<Formateur> findAll() { return repo.findAll(); }
    @Override public void delete(Long id) { repo.deleteById(id); }
}
