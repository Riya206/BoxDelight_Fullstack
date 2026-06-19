package com.subscriptionbox.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "customer_subscriptions")
public class CustomerSubscription {

    @Id
    private String id;

    private String customerEmail;

    private String subscriptionBoxId;

    private String subscriptionBoxName;

    private double price;

    private boolean active;

    public CustomerSubscription() {

    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getCustomerEmail() {
        return customerEmail;
    }

    public void setCustomerEmail(String customerEmail) {
        this.customerEmail = customerEmail;
    }

    public String getSubscriptionBoxId() {
        return subscriptionBoxId;
    }

    public void setSubscriptionBoxId(String subscriptionBoxId) {
        this.subscriptionBoxId = subscriptionBoxId;
    }

    public String getSubscriptionBoxName() {
        return subscriptionBoxName;
    }

    public void setSubscriptionBoxName(String subscriptionBoxName) {
        this.subscriptionBoxName = subscriptionBoxName;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }
}