package com.subscriptionbox.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.subscriptionbox.entity.CustomerSubscription;
import com.subscriptionbox.repository.CustomerSubscriptionRepository;

@Service
public class CustomerSubscriptionService {

    @Autowired
    private CustomerSubscriptionRepository
            customerSubscriptionRepository;

    public CustomerSubscription subscribeBox(
            CustomerSubscription subscription
    ) {

        subscription.setActive(true);

        return customerSubscriptionRepository
                .save(subscription);
    }

    public List<CustomerSubscription>
        getCustomerSubscriptions(String email) {

        return customerSubscriptionRepository
                .findByCustomerEmail(email);
    }
    public CustomerSubscription cancelSubscription(
            String id
    ) {

        CustomerSubscription subscription =
                customerSubscriptionRepository
                        .findById(id)
                        .orElse(null);

        if(subscription != null) {

            subscription.setActive(false);

            return customerSubscriptionRepository
                    .save(subscription);
        }

        return null;
    }
    public CustomerSubscription resumeSubscription(
            String id
    ) {

        CustomerSubscription subscription =
                customerSubscriptionRepository
                        .findById(id)
                        .orElse(null);

        if(subscription != null) {

            subscription.setActive(true);

            return customerSubscriptionRepository
                    .save(subscription);
        }

        return null;
    }
}