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

import com.subscriptionbox.entity.CustomerAddress;
import com.subscriptionbox.repository.CustomerAddressRepository;

@CrossOrigin(origins = { "http://localhost:5175", "http://localhost:5176" })
@RestController
public class CustomerAddressController {

    @Autowired
    private CustomerAddressRepository customerAddressRepository;

    @GetMapping("/addresses")
    public List<CustomerAddress> getAddresses(@RequestParam String email) {
        return customerAddressRepository.findByCustomerEmailIgnoreCase(email);
    }

    @PostMapping("/addresses")
    public CustomerAddress saveAddress(@RequestBody CustomerAddress address) {
        return customerAddressRepository.save(address);
    }

    @DeleteMapping("/addresses/{id}")
    public void deleteAddress(@PathVariable String id) {
        customerAddressRepository.deleteById(id);
    }
}
