package com.subscriptionbox.controller;

import com.subscriptionbox.dto.LoginRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.ResponseEntity;

import com.subscriptionbox.dto.RegisterRequest;
import com.subscriptionbox.service.AuthService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import com.subscriptionbox.config.JwtUtil;
import com.subscriptionbox.dto.AuthResponse;


@RestController
public class AuthController {

    @Autowired
    private AuthService authService;
    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public String registerUser(@RequestBody RegisterRequest request) {

        return authService.register(request);
    }
    @PostMapping("/login")
    public AuthResponse loginUser(@RequestBody LoginRequest request){

        return authService.login(
                request.getEmail(),
                request.getPassword()
        );
    }

    @PostMapping("/forgot-password")
    public String forgotPassword(@RequestBody ForgotPasswordRequest request) {

        return authService.requestPasswordReset(request.email());
    }

    @PostMapping("/reset-password")
    public String resetPassword(@RequestBody ResetPasswordRequest request) {

        return authService.resetPassword(
                request.token(),
                request.password()
        );
    }
    @GetMapping("/profile")
    public String profile() {

        return "Welcome to Protected Profile API";
    }
    @GetMapping("/validate")
    public String validateToken(@RequestHeader("Authorization") String token) {

        token = token.substring(7);

        String email = jwtUtil.extractEmail(token);

        boolean valid = jwtUtil.validateToken(token, email);

        if(valid) {
            return "Valid Token";
        }

        return "Invalid Token";
    }
    @GetMapping("/admin")
    public String adminAccess(
            @RequestHeader("Authorization") String token
    ) {

        token = token.substring(7);

        String role = jwtUtil.extractRole(token);

        if(role.equals("ADMIN")) {
            return "Welcome Admin";
        }

        return "Access Denied";
    }
    @GetMapping("/role")
    public String roleCheck(
            @RequestHeader("Authorization") String token
    ) {

        token = token.substring(7);

        String role = jwtUtil.extractRole(token);

        return "Role: " + role;
    }

    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<String> handleAuthError(ResponseStatusException error) {

        return ResponseEntity
                .status(error.getStatusCode())
                .body(error.getReason());
    }

    public record ForgotPasswordRequest(String email) {
    }

    public record ResetPasswordRequest(String token, String password) {
    }
}
