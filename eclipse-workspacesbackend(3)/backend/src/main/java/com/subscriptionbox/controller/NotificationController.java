package com.subscriptionbox.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.subscriptionbox.entity.Notification;
import com.subscriptionbox.service.NotificationService;

@RestController
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    @PostMapping("/notifications")
    public Notification sendNotification(
            @RequestBody Notification notification
    ) {

        return notificationService
                .sendNotification(notification);
    }

    @GetMapping("/notifications")
    public List<Notification> getNotifications(
            @RequestParam String email
    ) {

        return notificationService
                .getNotifications(email);
    }
}