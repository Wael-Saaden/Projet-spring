package com.iit.formation.service;

import com.iit.formation.entity.*;
import com.iit.formation.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
public class SeanceCoursService {

    private final SeanceCoursRepository seanceRepo;
    private final CoursRepository coursRepo;
    private final FormateurRepository formateurRepo;
    private final EtudiantRepository etudiantRepo;

    public SeanceCoursService(SeanceCoursRepository seanceRepo,
                              CoursRepository coursRepo,
                              FormateurRepository formateurRepo,
                              EtudiantRepository etudiantRepo) {
        this.seanceRepo = seanceRepo;
        this.coursRepo = coursRepo;
        this.formateurRepo = formateurRepo;
        this.etudiantRepo = etudiantRepo;
    }

    @Transactional
    public SeanceCours creerSeance(Long coursId,
                                   Long formateurId,
                                   Set<Long> etudiantIds,
                                   java.time.LocalDate date,
                                   LocalTime heureDebut,
                                   LocalTime heureFin,
                                   String salle) {

        Cours cours = coursRepo.findById(coursId).orElseThrow();
        Formateur formateur = formateurRepo.findById(formateurId).orElseThrow();

        Set<Etudiant> etudiants = new HashSet<>();
        for (Long etuId : etudiantIds) {
            Etudiant e = etudiantRepo.findById(etuId).orElseThrow();
            etudiants.add(e);
        }

        // 1) Vérifier conflits pour le formateur
        List<SeanceCours> seancesFormateur = seanceRepo.findByFormateurAndDate(formateur, date);
        for (SeanceCours s : seancesFormateur) {
            if (chevauchement(heureDebut, heureFin, s.getHeureDebut(), s.getHeureFin())) {
                throw new PlanningConflictException(
                        "Conflit pour le formateur " + formateur.getNom() +
                        " avec la séance ID=" + s.getId()
                );
            }
        }

        // 2) Vérifier conflits pour chaque étudiant
        for (Etudiant etu : etudiants) {
            List<SeanceCours> seancesEtu = seanceRepo.findByEtudiantsContainingAndDate(etu, date);
            for (SeanceCours s : seancesEtu) {
                if (chevauchement(heureDebut, heureFin, s.getHeureDebut(), s.getHeureFin())) {
                    throw new PlanningConflictException(
                            "Conflit pour l'étudiant " + etu.getNom() +
                            " avec la séance ID=" + s.getId()
                    );
                }
            }
        }

        // 3) Création de la séance
        SeanceCours seance = new SeanceCours();
        seance.setCours(cours);
        seance.setFormateur(formateur);
        seance.setEtudiants(etudiants);
        seance.setDate(date);
        seance.setHeureDebut(heureDebut);
        seance.setHeureFin(heureFin);
        seance.setSalle(salle);

        return seanceRepo.save(seance);
    }

    private boolean chevauchement(LocalTime d1, LocalTime f1, LocalTime d2, LocalTime f2) {
        // overlap si d1 < f2 ET f1 > d2
        return d1.isBefore(f2) && f1.isAfter(d2);
    }
}
