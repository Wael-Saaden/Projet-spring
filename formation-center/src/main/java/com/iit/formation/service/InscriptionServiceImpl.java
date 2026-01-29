package com.iit.formation.service;

import com.iit.formation.entity.Cours;
import com.iit.formation.entity.Etudiant;
import com.iit.formation.entity.Inscription;
import com.iit.formation.repository.CoursRepository;
import com.iit.formation.repository.EtudiantRepository;
import com.iit.formation.repository.InscriptionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class InscriptionServiceImpl implements InscriptionService {

    private final InscriptionRepository insRepo;
    private final EtudiantRepository etuRepo;
    private final CoursRepository coursRepo;
    private final MailService mailService;

    public InscriptionServiceImpl(
            InscriptionRepository insRepo,
            EtudiantRepository etuRepo,
            CoursRepository coursRepo,
            MailService mailService
    ) {
        this.insRepo = insRepo;
        this.etuRepo = etuRepo;
        this.coursRepo = coursRepo;
        this.mailService = mailService;
    }

    @Override
    public Inscription create(Long etudiantId, Long coursId) {

        // 🔹 Récupérer l'étudiant
        Etudiant etudiant = etuRepo.findById(etudiantId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Étudiant introuvable avec id=" + etudiantId));

        // 🔹 Récupérer le cours
        Cours cours = coursRepo.findById(coursId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Cours introuvable avec id=" + coursId));

        // 🔹 Vérifier doublon
        if (insRepo.findByEtudiantIdAndCoursId(etudiantId, coursId).isPresent()) {
            throw new IllegalStateException("L'étudiant est déjà inscrit à ce cours.");
        }

        // 🔹 Créer l'inscription
        Inscription inscription = new Inscription(etudiant, cours);

        // 🔹 Sauvegarder
        Inscription saved = insRepo.save(inscription);

        // 🔹 Envoi d'email (NON BLOQUANT)
        try {
            if (cours.getFormateur() != null && cours.getFormateur().getEmail() != null) {
                mailService.sendInscriptionMail(
                        cours.getFormateur().getEmail(),
                        etudiant.getNom() + " " + etudiant.getPrenom(),
                        cours.getTitre()
                );
            }
        } catch (Exception e) {
            System.out.println("⚠️ Email non envoyé (mode dev) : " + e.getMessage());
        }

        return saved;
    }

    @Override
    public List<Inscription> findByCours(Long coursId) {
        return insRepo.findByCoursId(coursId);
    }

    @Override
    public List<Inscription> findByEtudiant(Long etudiantId) {
        return insRepo.findByEtudiantId(etudiantId);
    }

    @Override
    public void delete(Long id) {
        insRepo.deleteById(id);
    }
}
