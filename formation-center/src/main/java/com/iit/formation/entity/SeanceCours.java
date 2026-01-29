package com.iit.formation.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "seance_cours")
public class SeanceCours {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Date de la séance
    @Column(name = "date", nullable = false)
    private LocalDate date;

    // Heure début / fin stockées en TIME
    @Column(name = "heure_debut", nullable = false)
    private LocalTime heureDebut;

    @Column(name = "heure_fin", nullable = false)
    private LocalTime heureFin;

    // Salle
    @Column(name = "salle", length = 100, nullable = false)
    private String salle;

    // Cours concerné
    @ManyToOne(optional = false)
    @JoinColumn(name = "cours_id")
    private Cours cours;

    // Formateur qui anime la séance
    @ManyToOne(optional = false)
    @JoinColumn(name = "formateur_id")
    private Formateur formateur;

    // Étudiants participants
    @ManyToMany
    @JoinTable(
            name = "seance_etudiants",
            joinColumns = @JoinColumn(name = "seance_id"),
            inverseJoinColumns = @JoinColumn(name = "etudiant_id")
    )
    private Set<Etudiant> etudiants = new HashSet<>();

    // ====== Getters / Setters ======

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }

    public LocalTime getHeureDebut() { return heureDebut; }
    public void setHeureDebut(LocalTime heureDebut) { this.heureDebut = heureDebut; }

    public LocalTime getHeureFin() { return heureFin; }
    public void setHeureFin(LocalTime heureFin) { this.heureFin = heureFin; }

    public String getSalle() { return salle; }
    public void setSalle(String salle) { this.salle = salle; }

    public Cours getCours() { return cours; }
    public void setCours(Cours cours) { this.cours = cours; }

    public Formateur getFormateur() { return formateur; }
    public void setFormateur(Formateur formateur) { this.formateur = formateur; }

    public Set<Etudiant> getEtudiants() { return etudiants; }
    public void setEtudiants(Set<Etudiant> etudiants) { this.etudiants = etudiants; }
}
