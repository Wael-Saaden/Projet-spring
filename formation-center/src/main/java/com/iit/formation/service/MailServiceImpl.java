package com.iit.formation.service;

import org.springframework.context.annotation.Profile;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class MailServiceImpl implements MailService {

    private final JavaMailSender mailSender;

    public MailServiceImpl(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Override
    public void sendInscriptionMail(String to, String etudiantNom, String coursNom) {

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject("Nouvelle inscription à votre cours");
        message.setText(
                "Bonjour,\n\n" +
                "L'étudiant " + etudiantNom +
                " s'est inscrit au cours \"" + coursNom + "\".\n\n" +
                "Formation Center"
        );

        mailSender.send(message);
    }
}
