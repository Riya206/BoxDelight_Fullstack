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

import com.subscriptionbox.entity.CartItem;
import com.subscriptionbox.repository.CartRepository;

@CrossOrigin(origins = { "http://localhost:5175", "http://localhost:5176" })
@RestController
public class CartController {

    @Autowired
    private CartRepository cartRepository;

    @GetMapping("/cart")
    public List<CartItem> getCart(@RequestParam String email) {
        return cartRepository.findByCustomerEmailIgnoreCase(email);
    }

    @PostMapping("/cart")
    public CartItem saveCartItem(@RequestBody CartItem item) {
        return cartRepository
                .findByCustomerEmailIgnoreCaseAndNameIgnoreCase(
                        item.getCustomerEmail(),
                        item.getName()
                )
                .map(existing -> {
                    existing.setProductId(item.getProductId());
                    existing.setPrice(item.getPrice());
                    existing.setImage(item.getImage());
                    existing.setPlan(item.getPlan());
                    existing.setQuantity(Math.max(1, item.getQuantity()));
                    return cartRepository.save(existing);
                })
                .orElseGet(() -> {
                    item.setQuantity(Math.max(1, item.getQuantity()));
                    return cartRepository.save(item);
                });
    }

    @DeleteMapping("/cart/{id}")
    public void deleteCartItem(@PathVariable String id) {
        cartRepository.deleteById(id);
    }
}
