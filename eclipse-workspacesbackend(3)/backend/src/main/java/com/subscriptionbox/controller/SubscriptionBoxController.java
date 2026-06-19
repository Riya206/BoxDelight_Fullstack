package com.subscriptionbox.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.subscriptionbox.entity.SubscriptionBox;
import com.subscriptionbox.service.SubscriptionBoxService;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.DeleteMapping;

@RestController
public class SubscriptionBoxController {

    @Autowired
    private SubscriptionBoxService subscriptionBoxService;

    @PostMapping("/boxes")
    public SubscriptionBox addBox(
            @RequestBody SubscriptionBox box
    ) {

        return subscriptionBoxService.addBox(box);
    }

    @GetMapping("/boxes")
    public List<SubscriptionBox> getAllBoxes() {

        return subscriptionBoxService.getAllBoxes();
    }
    @PutMapping("/boxes/pause/{id}")
    public SubscriptionBox pauseSubscription(
            @PathVariable String id
    ) {

        return subscriptionBoxService.pauseSubscription(id);
    }
    @PutMapping("/boxes/delivery/{id}")
    public SubscriptionBox updateDeliveryFrequency(
            @PathVariable String id,
            @RequestParam String frequency
    ) {

        return subscriptionBoxService
                .updateDeliveryFrequency(id, frequency);
    }
    @DeleteMapping("/boxes/{id}")
    public String deleteBox(
            @PathVariable String id
    ) {

        return subscriptionBoxService.deleteBox(id);
    }
    @GetMapping("/reports/total-boxes")
    public long getTotalBoxes() {

        return subscriptionBoxService.getTotalBoxes();
    }
    @GetMapping("/reports/paused-subscriptions")
    public long getPausedSubscriptions() {

        return subscriptionBoxService
                .getPausedSubscriptions();
    }
    @GetMapping("/reports/active-subscriptions")
    public long getActiveSubscriptions() {

        return subscriptionBoxService
                .getActiveSubscriptions();
    }
    @GetMapping("/reports/total-revenue")
    public double getTotalRevenue() {

        return subscriptionBoxService
                .getTotalRevenue();
    }
}