package com.subscriptionbox.controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.subscriptionbox.service.EmailService;

@RestController
public class EmailController {

    private final EmailService emailService;

    public EmailController(EmailService emailService) {
        this.emailService = emailService;
    }

    @PostMapping("/mail/send")
    public ResponseEntity<Map<String, String>> sendMail(
            @RequestBody SendMailRequest request
    ) {
        emailService.sendEmail(
                request.to(),
                request.subject(),
                request.message()
        );

        return ResponseEntity.ok(Map.of("message", "Mail sent successfully"));
    }

    @PostMapping("/mail/contact")
    public ResponseEntity<Map<String, String>> receiveContactMail(
            @RequestBody ContactMailRequest request
    ) {
        emailService.forwardContactMessage(
                request.name(),
                request.email(),
                request.subject(),
                request.message()
        );

        return ResponseEntity.ok(Map.of("message", "Message received successfully"));
    }

    public record SendMailRequest(
            String to,
            String subject,
            String message
    ) {
    }

    public record ContactMailRequest(
            String name,
            String email,
            String subject,
            String message
    ) {
    }
}
