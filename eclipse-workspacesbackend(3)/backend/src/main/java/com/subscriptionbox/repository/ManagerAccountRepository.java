package com.subscriptionbox.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.subscriptionbox.entity.ManagerAccount;

public interface ManagerAccountRepository
        extends MongoRepository<ManagerAccount, String> {
}
