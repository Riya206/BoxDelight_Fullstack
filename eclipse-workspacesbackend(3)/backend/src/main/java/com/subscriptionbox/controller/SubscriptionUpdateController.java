package com.subscriptionbox.controller;

import java.util.Comparator;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.subscriptionbox.entity.SubscriptionUpdate;
import com.subscriptionbox.repository.SubscriptionUpdateRepository;

@CrossOrigin(origins = { "http://localhost:5175", "http://localhost:5176" })
@RestController
public class SubscriptionUpdateController {

    @Autowired
    private SubscriptionUpdateRepository subscriptionUpdateRepository;

    @GetMapping("/subscription-updates")
    public List<SubscriptionUpdate> getUpdates(
            @RequestParam(required = false) String email
    ) {
        List<SubscriptionUpdate> updates = email == null || email.isBlank()
                ? subscriptionUpdateRepository.findAll()
                : subscriptionUpdateRepository.findByCustomerEmailIgnoreCase(email);

        return updates.stream()
                .sorted(Comparator.comparing(
                        SubscriptionUpdate::getUpdatedAt,
                        Comparator.nullsLast(Comparator.reverseOrder())
                ))
                .toList();
    }

    @PostMapping("/subscription-updates")
    public SubscriptionUpdate saveUpdate(@RequestBody SubscriptionUpdate update) {
        return subscriptionUpdateRepository.save(update);
    }
}
