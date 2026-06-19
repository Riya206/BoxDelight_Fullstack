package com.subscriptionbox.controller;
import org.json.JSONObject;
import org.springframework.web.bind.annotation.*;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
@RestController
@RequestMapping("/payment")
@CrossOrigin(origins = "*")
public class RazorpayController {
    private static final String KEY_ID =
            System.getenv().getOrDefault("RAZORPAY_KEY_ID", "rzp_test_Su398yc0pdHcOv");
    private static final String KEY_SECRET =
            System.getenv().getOrDefault("RAZORPAY_KEY_SECRET", "");
    @GetMapping("/create-order")
    public String createOrder(@RequestParam int amount) throws Exception {
        if (KEY_SECRET.isBlank()) {
            throw new IllegalStateException("Set RAZORPAY_KEY_SECRET before creating payment orders.");
        }

        RazorpayClient client =
                new RazorpayClient(KEY_ID, KEY_SECRET);
        JSONObject orderRequest = 
                new JSONObject();
        orderRequest.put("amount", amount * 100);
        orderRequest.put("currency", "INR");
        orderRequest.put("receipt", "txn_123456");
        Order order =
                client.orders.create(orderRequest);
        return order.toString();
    }
    @GetMapping("/test")
    public String test() {
        return "Razorpay Controller Working";
    }
}