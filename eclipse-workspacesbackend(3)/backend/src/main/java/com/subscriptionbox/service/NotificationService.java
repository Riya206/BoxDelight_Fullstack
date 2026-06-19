package com.subscriptionbox.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.subscriptionbox.entity.Notification;
import com.subscriptionbox.repository.NotificationRepository;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    public Notification sendNotification(
            Notification notification
    ) {

        return notificationRepository
                .save(notification);
    }

    public List<Notification>
        getNotifications(String email) {

        return notificationRepository
                .findByCustomerEmail(email);
    }
}