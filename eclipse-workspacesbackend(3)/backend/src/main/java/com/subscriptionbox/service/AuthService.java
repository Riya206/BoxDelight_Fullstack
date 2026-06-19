package com.subscriptionbox.service;

import java.time.Instant;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.subscriptionbox.dto.RegisterRequest;
import com.subscriptionbox.entity.User;
import com.subscriptionbox.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.subscriptionbox.config.JwtUtil;
import com.subscriptionbox.dto.AuthResponse;

@Service
public class AuthService {

    private static final String ADMIN_EMAIL = "boxdelightcare@gmail.com";
    private static final String ADMIN_NAME = "Admin";
    private static final String ADMIN_PASSWORD_HASH =
            "3b612c75a7b5048a435fb6ec81e52ff92d6d795a8b5a9c17070f6a63c97a53b2";

    private static final String MANAGER_EMAIL = "manager@boxdelight.com";
    private static final String MANAGER_NAME = "Manager";
    private static final String MANAGER_PASSWORD_HASH =
            "61b3ad24336c20515573dc7d875cb9295e8462cec645c3604ac58f1e241e20e0";

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private JwtUtil jwtUtil;
    @Autowired
    private EmailService emailService;

    @Value("${app.frontend-base-url:http://localhost:5176}")
    private String frontendBaseUrl;

    public String register(RegisterRequest request) {

        String email = normalize(request.getEmail());
        String role = getRoleForRegistration(request);
        User user = userRepository
                .findByEmail(email)
                .orElse(new User());

        if (user.getId() != null && "USER".equals(role)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Email already registered"
            );
        }

        user.setName(
                request.getName() == null
                        ? ""
                        : request.getName().trim()
        );
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(role);

        userRepository.save(user);

        return "User Registered Successfully";
    }
    public AuthResponse login(String email, String password) {

        String normalizedEmail = normalize(email);
        User user = userRepository.findByEmail(normalizedEmail).orElse(null);

        if(user == null) {

            return new AuthResponse(
                null,
                null,
                "User Not Found"
            );
        }

        if (!isSpecialLoginAllowed(user, password)) {
            return new AuthResponse(
                null,
                null,
                "Invalid Role Credentials"
            );
        }

        if(!passwordEncoder.matches(password, user.getPassword())) {

            return new AuthResponse(
                null,
                null,
                "Invalid Password"
            );
        }

        String token = jwtUtil.generateToken(
                user.getEmail(),
                user.getRole()
        );

        return new AuthResponse(
            token,
            user.getRole(),
            "Login Success",
            user.getName()
        );
    }

    public String requestPasswordReset(String email) {
        String normalizedEmail = normalize(email);
        User user = userRepository.findByEmail(normalizedEmail).orElse(null);

        if (user == null) {
            return "If this email is registered, a reset link will be sent.";
        }

        String token = UUID.randomUUID().toString();
        user.setResetPasswordToken(token);
        user.setResetPasswordTokenExpiresAt(
                Instant.now().plusSeconds(30 * 60).toEpochMilli()
        );
        userRepository.save(user);

        String resetLink =
                frontendBaseUrl.replaceAll("/+$", "")
                        + "/reset-password?token="
                        + token;

        emailService.sendEmail(
                user.getEmail(),
                "Reset your BoxDelight password",
                "Hi " + safeName(user) + ",\n\n"
                        + "Click this link to reset your BoxDelight password:\n"
                        + resetLink + "\n\n"
                        + "This link will expire in 30 minutes.\n\n"
                        + "If you did not request this, you can ignore this email.\n\n"
                        + "Thank you,\n"
                        + "BoxDelight"
        );

        return "Password reset link sent to your email.";
    }

    public String resetPassword(String token, String newPassword) {
        if (token == null || token.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Reset token is required");
        }

        if (newPassword == null || newPassword.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "New password is required");
        }

        User user = userRepository
                .findByResetPasswordToken(token.trim())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Invalid reset link"
                ));

        Long expiresAt = user.getResetPasswordTokenExpiresAt();
        if (expiresAt == null || expiresAt < Instant.now().toEpochMilli()) {
            user.setResetPasswordToken(null);
            user.setResetPasswordTokenExpiresAt(null);
            userRepository.save(user);
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Reset link has expired"
            );
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        user.setResetPasswordToken(null);
        user.setResetPasswordTokenExpiresAt(null);
        userRepository.save(user);

        return "Password reset successfully";
    }

    private String getRoleForRegistration(RegisterRequest request) {

        String email = normalize(request.getEmail());
        String name = request.getName() == null
                ? ""
                : request.getName().trim();
        String password = request.getPassword();

        if (ADMIN_EMAIL.equals(email)) {
            if (
                    ADMIN_NAME.equals(name)
                    && ADMIN_PASSWORD_HASH.equals(password)
            ) {
                return "ADMIN";
            }

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Admin account requires name Admin and password Admin123"
            );
        }

        if (MANAGER_EMAIL.equals(email)) {
            if (
                    MANAGER_NAME.equals(name)
                    && MANAGER_PASSWORD_HASH.equals(password)
            ) {
                return "MANAGER";
            }

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Manager account requires name Manager and password Manager123"
            );
        }

        return "USER";
    }

    private boolean isSpecialLoginAllowed(User user, String password) {

        String email = normalize(user.getEmail());

        if ("ADMIN".equals(user.getRole()) && !ADMIN_EMAIL.equals(email)) {
            return false;
        }

        if ("MANAGER".equals(user.getRole()) && !MANAGER_EMAIL.equals(email)) {
            return false;
        }

        if (ADMIN_EMAIL.equals(email)) {
            return ADMIN_NAME.equals(user.getName())
                    && ADMIN_PASSWORD_HASH.equals(password)
                    && "ADMIN".equals(user.getRole());
        }

        if (MANAGER_EMAIL.equals(email)) {
            return MANAGER_NAME.equals(user.getName())
                    && MANAGER_PASSWORD_HASH.equals(password)
                    && "MANAGER".equals(user.getRole());
        }

        return true;
    }

    private String normalize(String value) {

        return value == null
                ? ""
                : value.trim().toLowerCase();
    }

    private String safeName(User user) {
        return user.getName() == null || user.getName().isBlank()
                ? "Customer"
                : user.getName();
    }
}
