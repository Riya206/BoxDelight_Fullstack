package com.subscriptionbox.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.subscriptionbox.entity.SubscriptionBox;
import com.subscriptionbox.repository.SubscriptionBoxRepository;

@Service
public class SubscriptionBoxService {

    @Autowired
    private SubscriptionBoxRepository subscriptionBoxRepository;

    public SubscriptionBox addBox(
            SubscriptionBox box
    ) {

        return subscriptionBoxRepository.save(box);
    }

    public List<SubscriptionBox> getAllBoxes() {

        return subscriptionBoxRepository.findAll();
    }
    public SubscriptionBox pauseSubscription(
            String id
    ) {

        SubscriptionBox box =
                subscriptionBoxRepository.findById(id).orElse(null);

        if(box != null) {

            box.setPaused(true);

            return subscriptionBoxRepository.save(box);
        }

        return null;
    }
    public SubscriptionBox updateDeliveryFrequency(
            String id,
            String frequency
    ) {

        SubscriptionBox box =
                subscriptionBoxRepository.findById(id).orElse(null);

        if(box != null) {

            box.setDeliveryFrequency(frequency);

            return subscriptionBoxRepository.save(box);
        }

        return null;
    }
    public String deleteBox(String id) {

        subscriptionBoxRepository.deleteById(id);

        return "Subscription Box Deleted Successfully";
    }
    public long getTotalBoxes() {

        return subscriptionBoxRepository.count();
    }
    public long getPausedSubscriptions() {

        return subscriptionBoxRepository
                .countByPaused(true);
    }
    public long getActiveSubscriptions() {

        return subscriptionBoxRepository
                .countByPausedFalse();
    }
    public double getTotalRevenue() {

        List<SubscriptionBox> boxes =
                subscriptionBoxRepository.findAll();

        double total = 0;

        for(SubscriptionBox box : boxes) {

            total += box.getPrice();
        }

        return total;
    }
}