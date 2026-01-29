package com.iit.formation.service;

import com.iit.formation.entity.Etudiant;
import com.iit.formation.repository.EtudiantRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class EtudiantServiceImpl implements EtudiantService {

    private final EtudiantRepository repo;

    public EtudiantServiceImpl(EtudiantRepository repo){
        this.repo = repo;
    }

    @Override
    public Etudiant save(Etudiant e){
        return repo.save(e);
    }

    @Override
    public Page<Etudiant> list(Pageable pageable){
        return repo.findAll(pageable);
    }

    @Override
    public void delete(Long id){
        repo.deleteById(id);
    }
}
