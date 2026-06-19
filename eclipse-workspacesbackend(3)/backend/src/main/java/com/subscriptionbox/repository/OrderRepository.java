package com.subscriptionbox.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.subscriptionbox.entity.Order;

public interface OrderRepository
        extends MongoRepository<Order, String> {

    List<Order> findByCustomerEmail(
            String customerEmail
    );
    List<Order> findAll();
}