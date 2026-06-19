package com.subscriptionbox.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.subscriptionbox.entity.CustomerSubscription;
import com.subscriptionbox.service.CustomerSubscriptionService;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RestController
public class CustomerSubscriptionController {

    @Autowired
    private CustomerSubscriptionService
            customerSubscriptionService;

    @PostMapping("/subscribe")
    public CustomerSubscription subscribeBox(
            @RequestBody CustomerSubscription subscription
    ) {

        return customerSubscriptionService
                .subscribeBox(subscription);
    }

    @GetMapping("/my-subscriptions")
    public List<CustomerSubscription>
        getCustomerSubscriptions(
                @RequestParam String email
        ) {

        return customerSubscriptionService
                .getCustomerSubscriptions(email);
    }
    @PutMapping("/cancel-subscription/{id}")
    public CustomerSubscription cancelSubscription(
            @PathVariable String id
    ) {

        return customerSubscriptionService
                .cancelSubscription(id);
    }
    @PutMapping("/resume-subscription/{id}")
    public CustomerSubscription resumeSubscription(
            @PathVariable String id
    ) {

        return customerSubscriptionService
                .resumeSubscription(id);
    }
}