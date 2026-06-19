package com.subscriptionbox.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.subscriptionbox.entity.CustomerAddress;

public interface CustomerAddressRepository
        extends MongoRepository<CustomerAddress, String> {

    List<CustomerAddress> findByCustomerEmailIgnoreCase(String customerEmail);
}
