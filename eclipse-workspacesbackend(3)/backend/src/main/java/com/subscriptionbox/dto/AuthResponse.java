package com.subscriptionbox.dto;

public class AuthResponse {

    private String token;
    private String role;
    private String message;
    private String name;

    public AuthResponse() {

    }

    public AuthResponse(String token, String role, String message) {
        this.token = token;
        this.role = role;
        this.message = message;
    }

    public AuthResponse(String token, String role, String message, String name) {
        this.token = token;
        this.role = role;
        this.message = message;
        this.name = name;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}
