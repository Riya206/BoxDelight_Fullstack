package com.subscriptionbox.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.subscriptionbox.entity.Review;
import com.subscriptionbox.service.ReviewService;

@CrossOrigin(origins = {
        "http://localhost:5175",
        "http://localhost:5176"
})
@RestController
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    @GetMapping("/reviews/product")
    public List<Review> getProductReviews(
            @RequestParam String productName
    ) {

        return reviewService
                .getProductReviews(productName);
    }

    @PostMapping("/reviews")
    public Review addReview(
            @RequestBody Review review
    ) {

        return reviewService.addReview(review);
    }

    @DeleteMapping("/reviews/{id}")
    public void deleteReview(
            @org.springframework.web.bind.annotation.PathVariable String id,
            @RequestParam String email
    ) {

        reviewService.deleteReview(id, email);
    }
}
