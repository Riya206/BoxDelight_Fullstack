package com.subscriptionbox.service;

import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import com.subscriptionbox.entity.Order;
import com.subscriptionbox.repository.UserRepository;

@Service
public class EmailService {

    private final JavaMailSender mailSender;
    private final UserRepository userRepository;

    @Value("${spring.mail.username:boxdelightcare@gmail.com}")
    private String senderEmail;

    @Value("${spring.mail.password:}")
    private String mailPassword;

    @Value("${app.mail.support-to:boxdelightcare@gmail.com}")
    private String supportEmail;

    public EmailService(
            ObjectProvider<JavaMailSender> mailSenderProvider,
            UserRepository userRepository
    ) {
        this.mailSender = mailSenderProvider.getIfAvailable();
        this.userRepository = userRepository;
    }

    public void sendOrderPlacedEmail(Order order) {
        sendOrderEmail(
                order,
                "Your BoxDelight order has been placed",
                "Your order for " + safeBoxName(order) + " has been placed successfully."
        );
    }

    public void sendOrderStatusEmail(Order order) {
        String status = normalizeStatus(order.getPaymentStatus());
        String sentence = getStatusSentence(status, safeBoxName(order));

        sendOrderEmail(
                order,
                "Your BoxDelight order is " + status.toLowerCase(),
                sentence
        );
    }

    public void sendEmail(String to, String subject, String body) {
        if (to == null || to.isBlank()) {
            throw new IllegalArgumentException("Recipient email is required");
        }

        sendPlainEmail(to, subject, body);
    }

    public void forwardContactMessage(
            String customerName,
            String customerEmail,
            String subject,
            String message
    ) {
        String safeSubject =
                subject == null || subject.isBlank()
                        ? "BoxDelight customer message"
                        : subject.trim();

        String body =
                "New message received from BoxDelight.\n\n"
                        + "Name: " + safeText(customerName, "Customer") + "\n"
                        + "Email: " + safeText(customerEmail, "Not provided") + "\n"
                        + "Subject: " + safeSubject + "\n\n"
                        + safeText(message, "No message provided");

        sendPlainEmail(supportEmail, "[BoxDelight] " + safeSubject, body);
    }

    private void sendOrderEmail(Order order, String subject, String leadMessage) {
        String recipient = order.getCustomerEmail();

        if (recipient == null || recipient.isBlank()) {
            return;
        }

        if (mailSender == null || mailPassword == null || mailPassword.isBlank()) {
            System.out.println(
                    "Email skipped. Configure spring.mail.password to send: "
                    + subject
                    + " -> "
                    + recipient
            );
            return;
        }

        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(senderEmail);
        message.setTo(recipient);
        message.setSubject(subject);
        message.setText(buildEmailBody(order, leadMessage));

        try {
            mailSender.send(message);
        } catch (Exception error) {
            System.out.println(
                    "Email failed for "
                    + recipient
                    + ": "
                    + error.getMessage()
            );
        }
    }

    private void sendPlainEmail(String to, String subject, String body) {
        if (mailSender == null || mailPassword == null || mailPassword.isBlank()) {
            throw new IllegalStateException(
                    "SMTP password is not configured. Set SMTP_PASSWORD before starting the backend."
            );
        }

        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(senderEmail);
        message.setTo(to.trim());
        message.setSubject(
                subject == null || subject.isBlank()
                        ? "BoxDelight"
                        : subject.trim()
        );
        message.setText(body == null || body.isBlank() ? "BoxDelight message" : body);

        mailSender.send(message);
    }

    private String buildEmailBody(Order order, String leadMessage) {
        String customerName = userRepository
                .findByEmail(order.getCustomerEmail())
                .map(user -> user.getName())
                .filter(name -> name != null && !name.isBlank())
                .orElse("Customer");

        return "Dear " + customerName + ",\n\n"
                + leadMessage + "\n\n"
                + "Order Details\n"
                + "Order ID: #" + safeId(order) + "\n"
                + "Product: " + safeBoxName(order) + "\n"
                + "Total Amount: Rs." + order.getAmount() + "\n"
                + "Status: " + normalizeStatus(order.getPaymentStatus()) + "\n\n"
                + "You can track your order from your BoxDelight account.\n\n"
                + "Thank you,\n"
                + "BoxDelight";
    }

    private String getStatusSentence(String status, String boxName) {
        if ("CONFIRMED".equals(status)) {
            return "Your " + boxName + " order has been confirmed.";
        }
        if ("SHIPPED".equals(status)) {
            return "Your " + boxName + " order has been shipped.";
        }
        if ("OUT FOR DELIVERY".equals(status)) {
            return "Your " + boxName + " order is out for delivery.";
        }
        if ("DELIVERED".equals(status) || "COMPLETED".equals(status)) {
            return "Your " + boxName + " order has been delivered.";
        }
        if ("CANCELLED".equals(status) || "CANCELED".equals(status)) {
            return "Your " + boxName + " order has been cancelled.";
        }
        return "Your " + boxName + " order status is now " + status + ".";
    }

    private String normalizeStatus(String status) {
        if (status == null || status.isBlank()) {
            return "PLACED";
        }
        return status.trim().replace("_", " ").toUpperCase();
    }

    private String safeBoxName(Order order) {
        return order.getBoxName() == null || order.getBoxName().isBlank()
                ? "BoxDelight Box"
                : order.getBoxName();
    }

    private String safeId(Order order) {
        return order.getId() == null || order.getId().isBlank()
                ? "pending"
                : order.getId();
    }

    private String safeText(String value, String fallback) {
        return value == null || value.isBlank() ? fallback : value.trim();
    }
}
