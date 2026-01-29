package com.iit.formation.service;

import com.iit.formation.entity.Cours;

import java.util.List;

public interface ReportingService {

    double calculerMoyenneEtudiant(Long etudiantId);

    double calculerTauxReussiteCours(Long coursId, double seuil);

    List<CoursStats> topCoursLesPlusSuivis(int limit);

    class CoursStats {
        private Cours cours;
        private long nbInscriptions;

        public CoursStats(Cours cours, long nbInscriptions) {
            this.cours = cours;
            this.nbInscriptions = nbInscriptions;
        }

        public Cours getCours() { return cours; }
        public long getNbInscriptions() { return nbInscriptions; }
    }
}
