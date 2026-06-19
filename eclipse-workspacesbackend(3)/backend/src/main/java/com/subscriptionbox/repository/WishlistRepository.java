package com.subscriptionbox.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.subscriptionbox.entity.WishlistItem;

public interface WishlistRepository
        extends MongoRepository<WishlistItem, String> {

    List<WishlistItem> findByCustomerEmailIgnoreCase(String customerEmail);

    Optional<WishlistItem> findByCustomerEmailIgnoreCaseAndNameIgnoreCase(
            String customerEmail,
            String name
    );
}
