package com.iit.formation.service;

import com.iit.formation.entity.Cours;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface CoursService {
    Cours save(Cours c);
    Cours findById(Long id);
    Page<Cours> list(Pageable pageable);
    void delete(Long id);
}
