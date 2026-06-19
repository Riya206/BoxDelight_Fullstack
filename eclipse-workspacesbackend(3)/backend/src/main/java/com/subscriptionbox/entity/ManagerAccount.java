package com.subscriptionbox.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "manager_accounts")
public class ManagerAccount {

    @Id
    private String id;

    private String name;
    private String email;
    private String phone;
    private String role;
    private String responsibilities;
    private String status;
    private String joined;

    public ManagerAccount() {
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public String getResponsibilities() { return responsibilities; }
    public void setResponsibilities(String responsibilities) { this.responsibilities = responsibilities; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getJoined() { return joined; }
    public void setJoined(String joined) { this.joined = joined; }
}
