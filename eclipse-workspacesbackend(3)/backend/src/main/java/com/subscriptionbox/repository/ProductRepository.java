package com.subscriptionbox.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.subscriptionbox.entity.Product;

public interface ProductRepository
        extends MongoRepository<Product, String> {

}