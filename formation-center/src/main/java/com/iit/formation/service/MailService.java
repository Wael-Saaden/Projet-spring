package com.iit.formation.service;

public interface MailService {
    void sendInscriptionMail(String to, String etudiantNom, String coursNom);
}
