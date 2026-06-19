package com.subscriptionbox.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.subscriptionbox.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    Optional<User> findByResetPasswordToken(String resetPasswordToken);

}
