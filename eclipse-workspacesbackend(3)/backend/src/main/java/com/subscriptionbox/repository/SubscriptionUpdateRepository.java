package com.subscriptionbox.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.subscriptionbox.entity.SubscriptionUpdate;

public interface SubscriptionUpdateRepository
        extends MongoRepository<SubscriptionUpdate, String> {

    List<SubscriptionUpdate> findByCustomerEmailIgnoreCase(String customerEmail);
}
