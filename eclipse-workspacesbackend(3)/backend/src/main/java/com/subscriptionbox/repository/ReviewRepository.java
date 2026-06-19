package com.subscriptionbox.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.subscriptionbox.entity.Review;

public interface ReviewRepository
        extends MongoRepository<Review, String> {

    List<Review> findByProductNameIgnoreCase(
            String productName
    );

    Optional<Review> findByProductNameIgnoreCaseAndCustomerEmailIgnoreCase(
            String productName,
            String customerEmail
    );
}
