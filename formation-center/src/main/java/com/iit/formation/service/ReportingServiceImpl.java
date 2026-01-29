package com.iit.formation.service;

import com.iit.formation.entity.Cours;
import com.iit.formation.entity.Note;
import com.iit.formation.repository.CoursRepository;
import com.iit.formation.repository.InscriptionRepository;
import com.iit.formation.repository.NoteRepository;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ReportingServiceImpl implements ReportingService {

    private final NoteRepository noteRepo;
    private final InscriptionRepository insRepo;
    private final CoursRepository coursRepo;

    public ReportingServiceImpl(NoteRepository noteRepo,
                                InscriptionRepository insRepo,
                                CoursRepository coursRepo) {
        this.noteRepo = noteRepo;
        this.insRepo = insRepo;
        this.coursRepo = coursRepo;
    }

    @Override
    public double calculerMoyenneEtudiant(Long etudiantId) {
        List<Note> notes = noteRepo.findByEtudiantId(etudiantId);
        if (notes.isEmpty()) return 0.0;
        return notes.stream()
                .filter(n -> n.getValeur() != null)
                .mapToDouble(Note::getValeur)
                .average()
                .orElse(0.0);
    }

    @Override
    public double calculerTauxReussiteCours(Long coursId, double seuil) {
        List<Note> notes = noteRepo.findByCoursId(coursId);
        if (notes.isEmpty()) return 0.0;

        long nbTotal = notes.size();
        long nbReussites = notes.stream()
                .filter(n -> n.getValeur() != null && n.getValeur() >= seuil)
                .count();

        return (nbReussites * 100.0) / nbTotal;
    }

    @Override
    public List<CoursStats> topCoursLesPlusSuivis(int limit) {
        List<Cours> cours = coursRepo.findAll();

        return cours.stream()
                .map(c -> new CoursStats(
                        c,
                        insRepo.countByCoursId(c.getId())
                ))
                .sorted(Comparator.comparingLong(CoursStats::getNbInscriptions).reversed())
                .limit(limit)
                .collect(Collectors.toList());
    }
}
