package com.subscriptionbox.service;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.subscriptionbox.entity.Order;
import com.subscriptionbox.entity.Review;
import com.subscriptionbox.repository.OrderRepository;
import com.subscriptionbox.repository.ReviewRepository;

@Service
public class ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private OrderRepository orderRepository;

    public List<Review> getProductReviews(
            String productName
    ) {

        return reviewRepository
                .findByProductNameIgnoreCase(productName)
                .stream()
                .sorted(Comparator.comparing(
                        Review::getCreatedAt,
                        Comparator.nullsLast(Comparator.reverseOrder())
                ))
                .toList();
    }

    public Review addReview(Review review) {

        if (review.getCustomerEmail() == null
                || review.getCustomerEmail().isBlank()
                || review.getProductName() == null
                || review.getProductName().isBlank()) {
            throw new RuntimeException(
                    "Product and customer email are required"
            );
        }

        boolean purchased =
                orderRepository
                        .findByCustomerEmail(
                                review.getCustomerEmail()
                        )
                        .stream()
                        .anyMatch(order ->
                                isPurchasedProduct(order, review)
                        );

        if (!purchased) {
            throw new RuntimeException(
                    "Only users who purchased this product can review it"
            );
        }

        if (review.getRating() < 1 || review.getRating() > 5) {
            throw new RuntimeException(
                    "Rating must be between 1 and 5"
            );
        }

        if (review.getComment() == null
                || review.getComment().isBlank()) {
            throw new RuntimeException(
                    "Review comment is required"
            );
        }

        Review savedReview = reviewRepository
                .findByProductNameIgnoreCaseAndCustomerEmailIgnoreCase(
                        review.getProductName(),
                        review.getCustomerEmail()
                )
                .orElse(review);

        savedReview.setProductName(review.getProductName());
        savedReview.setCustomerEmail(review.getCustomerEmail());
        savedReview.setCustomerName(review.getCustomerName());
        savedReview.setRating(review.getRating());
        savedReview.setComment(review.getComment().trim());
        savedReview.setImage(review.getImage());

        savedReview.setCreatedAt(
                LocalDateTime.now().toString()
        );

        return reviewRepository.save(savedReview);
    }

    public void deleteReview(
            String id,
            String email
    ) {

        Review review =
                reviewRepository
                        .findById(id)
                        .orElseThrow(() ->
                                new RuntimeException("Review not found")
                        );

        if (email == null
                || review.getCustomerEmail() == null
                || !review.getCustomerEmail().equalsIgnoreCase(email)) {
            throw new RuntimeException(
                    "You can delete only your own review"
            );
        }

        reviewRepository.deleteById(id);
    }

    private boolean isPurchasedProduct(
            Order order,
            Review review
    ) {

        return productMatches(
                        order.getBoxName(),
                        review.getProductName()
                )
                && order.getPaymentStatus() != null
                && (
                        order.getPaymentStatus().equalsIgnoreCase("DELIVERED")
                        || order.getPaymentStatus().equalsIgnoreCase("COMPLETED")
                );
    }

    private boolean productMatches(
            String orderProduct,
            String reviewProduct
    ) {

        if (orderProduct == null || reviewProduct == null) {
            return false;
        }

        String orderName = normalize(orderProduct);
        String productName = normalize(reviewProduct);

        return orderName.equals(productName)
                || orderName.contains(productName)
                || productName.contains(orderName);
    }

    private String normalize(String value) {
        return value
                .toLowerCase()
                .replaceAll("[^a-z0-9]", "");
    }
}
