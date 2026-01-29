package com.iit.formation.service;

import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;

@Service
@Profile("dev")
public class MockMailService implements MailService {

    @Override
    public void sendInscriptionMail(String to, String etudiantNom, String coursNom) {
        System.out.println("📧 [MOCK MAIL]");
        System.out.println("To       : " + to);
        System.out.println("Étudiant : " + etudiantNom);
        System.out.println("Cours    : " + coursNom);
    }
}
