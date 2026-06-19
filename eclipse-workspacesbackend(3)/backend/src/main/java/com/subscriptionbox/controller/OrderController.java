package com.subscriptionbox.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.subscriptionbox.entity.Order;
import com.subscriptionbox.service.OrderService;

@RestController
public class OrderController {

    @Autowired
    private OrderService orderService;

    @PostMapping("/orders")
    public Order placeOrder(
            @RequestBody Order order
    ) {

        return orderService.placeOrder(order);
    }

    @GetMapping("/orders")
    public List<Order> getCustomerOrders(
            @RequestParam String email
    ) {

        return orderService
                .getCustomerOrders(email);
    }
    @GetMapping("/admin/orders")
    public List<Order> getAllOrders() {

        return orderService.getAllOrders();
    }

    @PutMapping("/admin/orders/{id}/status")
    public Order updateOrderStatus(
            @PathVariable String id,
            @RequestParam String status
    ) {

        return orderService.updateOrderStatus(
                id,
                status
        );
    }
}
