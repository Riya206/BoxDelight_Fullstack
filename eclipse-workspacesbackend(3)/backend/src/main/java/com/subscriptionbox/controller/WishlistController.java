package com.subscriptionbox.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.subscriptionbox.entity.WishlistItem;
import com.subscriptionbox.repository.WishlistRepository;

@CrossOrigin(origins = { "http://localhost:5175", "http://localhost:5176" })
@RestController
public class WishlistController {

    @Autowired
    private WishlistRepository wishlistRepository;

    @GetMapping("/wishlist")
    public List<WishlistItem> getWishlist(@RequestParam String email) {
        return wishlistRepository.findByCustomerEmailIgnoreCase(email);
    }

    @PostMapping("/wishlist")
    public WishlistItem saveWishlistItem(@RequestBody WishlistItem item) {
        return wishlistRepository
                .findByCustomerEmailIgnoreCaseAndNameIgnoreCase(
                        item.getCustomerEmail(),
                        item.getName()
                )
                .map(existing -> {
                    existing.setProductId(item.getProductId());
                    existing.setPrice(item.getPrice());
                    existing.setImage(item.getImage());
                    existing.setPlan(item.getPlan());
                    return wishlistRepository.save(existing);
                })
                .orElseGet(() -> wishlistRepository.save(item));
    }

    @DeleteMapping("/wishlist/{id}")
    public void deleteWishlistItem(@PathVariable String id) {
        wishlistRepository.deleteById(id);
    }
}
