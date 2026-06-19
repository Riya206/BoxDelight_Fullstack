package com.subscriptionbox.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.subscriptionbox.entity.Notification;

public interface NotificationRepository
        extends MongoRepository<Notification, String> {

    List<Notification>
        findByCustomerEmail(String customerEmail);
}