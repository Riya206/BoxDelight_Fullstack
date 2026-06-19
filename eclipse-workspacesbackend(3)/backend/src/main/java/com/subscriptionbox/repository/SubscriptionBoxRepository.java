package com.subscriptionbox.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.subscriptionbox.entity.SubscriptionBox;

public interface SubscriptionBoxRepository
        extends MongoRepository<SubscriptionBox, String> {
	long countByPaused(boolean paused);
	long countByPausedFalse();

}