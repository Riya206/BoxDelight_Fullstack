package com.subscriptionbox.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.concurrent.CompletableFuture;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.subscriptionbox.entity.Order;
import com.subscriptionbox.repository.OrderRepository;
import com.subscriptionbox.entity.Notification;
import com.subscriptionbox.repository.NotificationRepository;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;
    @Autowired
    private NotificationRepository notificationRepository;
    @Autowired
    private EmailService emailService;
    

    public Order placeOrder(Order order) {

        order.setPaymentStatus("PAID");
        order.setCreatedAt(LocalDateTime.now().toString());
        Order savedOrder = orderRepository.save(order);
        Notification notification = new Notification();

        notification.setCustomerEmail(
                savedOrder.getCustomerEmail()
        );

        notification.setMessage(
                "Your order for "
                + savedOrder.getBoxName()
                + " has been placed successfully"
        );

        notificationRepository.save(notification);
        emailService.sendOrderPlacedEmail(savedOrder);

        return savedOrder;
    }


    public List<Order> getCustomerOrders(
            String email
    ) {

        return orderRepository
                .findByCustomerEmail(email);
    }
    public List<Order> getAllOrders() {

        return orderRepository.findAll();
    }

    public Order updateOrderStatus(
            String id,
            String status
    ) {

        Order order =
                orderRepository
                        .findById(id)
                        .orElseThrow();

        order.setPaymentStatus(status);

        Order savedOrder = orderRepository.save(order);
        CompletableFuture.runAsync(() -> {
            try {
                emailService.sendOrderStatusEmail(savedOrder);
            } catch (Exception exception) {
                System.err.println(
                        "Order status saved, but status email could not be sent: "
                        + exception.getMessage()
                );
            }
        });

        return savedOrder;
    }
}
