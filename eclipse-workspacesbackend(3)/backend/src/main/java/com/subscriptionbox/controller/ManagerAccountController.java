package com.subscriptionbox.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.subscriptionbox.entity.ManagerAccount;
import com.subscriptionbox.repository.ManagerAccountRepository;

@CrossOrigin(origins = { "http://localhost:5175", "http://localhost:5176" })
@RestController
public class ManagerAccountController {

    @Autowired
    private ManagerAccountRepository managerAccountRepository;

    @GetMapping("/managers")
    public List<ManagerAccount> getManagers() {
        return managerAccountRepository.findAll();
    }

    @PostMapping("/managers")
    public ManagerAccount saveManager(@RequestBody ManagerAccount manager) {
        return managerAccountRepository.save(manager);
    }

    @PutMapping("/managers/{id}/status")
    public ManagerAccount updateStatus(
            @PathVariable String id,
            @RequestParam String status
    ) {
        ManagerAccount manager = managerAccountRepository
                .findById(id)
                .orElseThrow(() -> new RuntimeException("Manager not found"));

        manager.setStatus(status);
        return managerAccountRepository.save(manager);
    }
}
