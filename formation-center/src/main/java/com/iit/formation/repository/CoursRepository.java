package com.iit.formation.repository;

import com.iit.formation.entity.Cours;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface CoursRepository extends JpaRepository<Cours, Long> {
    Optional<Cours> findByCode(String code);
}
