package com.subscriptionbox.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.subscriptionbox.entity.CustomerSubscription;

public interface CustomerSubscriptionRepository
        extends MongoRepository<CustomerSubscription, String> {

    List<CustomerSubscription>
        findByCustomerEmail(String customerEmail);
}