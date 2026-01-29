package com.iit.formation;

import com.iit.formation.entity.*;
import com.iit.formation.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.time.LocalDate;

@SpringBootApplication
public class FormationCenterApplication {

    public static void main(String[] args) {
        SpringApplication.run(FormationCenterApplication.class, args);
    }

    @Bean
    CommandLineRunner initData(
            FormateurRepository formateurRepo,
            EtudiantRepository etudiantRepo,
            CoursRepository coursRepo,
            InscriptionRepository inscriptionRepo,
            NoteRepository noteRepo
    ) {
        return args -> {

            System.out.println("=== [INIT] Démarrage initialisation des données ===");

            // ⚠ Si des cours existent déjà, on ne réinsère pas (évite doublons)
            if (coursRepo.count() > 0) {
                System.out.println("=== [INIT] Données déjà présentes, aucune insertion ===");
                return;
            }

            // ---------- FORMATEUR ----------
            Formateur f1 = formateurRepo.findByEmail("ali.salah@iit.tn")
                    .orElseGet(() -> {
                        Formateur f = new Formateur();
                        f.setNom("Ali Ben Salah");
                        f.setSpecialite("Java / Spring Boot");
                        f.setEmail("ali.salah@iit.tn");
                        return formateurRepo.save(f);
                    });

            System.out.println("[INIT] Formateur utilisé : " + f1.getEmail());

            // ---------- ETUDIANTS ----------
            Etudiant e1 = new Etudiant();
            e1.setNom("Zied");
            e1.setPrenom("Ali");                // si tu as un champ prenom
            e1.setEmail("zied@test.com");
            e1.setMatricule("ETU001");          // ⬅⬅ OBLIGATOIRE
            etudiantRepo.save(e1);

            Etudiant e2 = new Etudiant();
            e2.setNom("Mouna");
            e2.setPrenom("Salah");              // optionnel si existe
            e2.setEmail("mouna@test.com");
            e2.setMatricule("ETU002");          // ⬅⬅ OBLIGATOIRE
            etudiantRepo.save(e2);

            System.out.println("[INIT] Étudiants créés : " + e1.getNom() + ", " + e2.getNom());

            // ---------- COURS ----------
            Cours c1 = new Cours();
            c1.setCode("CS101");
            c1.setTitre("Spring Boot Avancé");
            c1.setDescription("Spring Boot + JPA + Security");
            c1.setFormateur(f1);

            Cours c2 = new Cours();
            c2.setCode("CS102");
            c2.setTitre("JPA & Hibernate");
            c2.setDescription("Mapping objet/relationnel avec Hibernate");
            c2.setFormateur(f1);

            coursRepo.saveAndFlush(c1);
            coursRepo.saveAndFlush(c2);

            System.out.println("[INIT] Cours créés : " + c1.getCode() + ", " + c2.getCode());

            // ---------- INSCRIPTIONS ----------
            Inscription ins1 = new Inscription();
            ins1.setEtudiant(e1);
            ins1.setCours(c1);
            ins1.setDateInscription(LocalDate.now());
            inscriptionRepo.save(ins1);

            Inscription ins2 = new Inscription();
            ins2.setEtudiant(e2);
            ins2.setCours(c1);
            ins2.setDateInscription(LocalDate.now());
            inscriptionRepo.save(ins2);

            System.out.println("[INIT] Inscriptions créées pour CS101");

            // ---------- NOTES ----------
            Note n1 = new Note();
            n1.setValeur(18.5);
            n1.setCours(c1);
            n1.setEtudiant(e1);
            noteRepo.save(n1);

            Note n2 = new Note();
            n2.setValeur(15.0);
            n2.setCours(c1);
            n2.setEtudiant(e2);
            noteRepo.save(n2);

            System.out.println("=== [INIT] Données initiales insérées AVEC SUCCÈS ===");
        };
    }

}
