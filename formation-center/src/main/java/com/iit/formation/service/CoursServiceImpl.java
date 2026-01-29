package com.iit.formation.service;

import com.iit.formation.entity.Cours;
import com.iit.formation.repository.CoursRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class CoursServiceImpl implements CoursService {
    private final CoursRepository repo;
    public CoursServiceImpl(CoursRepository repo) { this.repo = repo; }

    @Override public Cours save(Cours c) { return repo.save(c); }
    @Override public Cours findById(Long id) { return repo.findById(id).orElse(null); }
    @Override public Page<Cours> list(Pageable pageable) { return repo.findAll(pageable); }
    @Override public void delete(Long id) { repo.deleteById(id); }
}
