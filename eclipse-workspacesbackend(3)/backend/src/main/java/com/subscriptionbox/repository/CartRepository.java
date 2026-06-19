package com.subscriptionbox.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.subscriptionbox.entity.CartItem;

public interface CartRepository
        extends MongoRepository<CartItem, String> {

    List<CartItem> findByCustomerEmailIgnoreCase(String customerEmail);

    Optional<CartItem> findByCustomerEmailIgnoreCaseAndNameIgnoreCase(
            String customerEmail,
            String name
    );
}
