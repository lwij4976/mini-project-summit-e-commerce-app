package com.summit_ecommerce_platform.user_service.repository;

import com.summit_ecommerce_platform.user_service.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, String> {
    Optional<User> findByEmail(String email);

    Optional<User> findByCognitoId(String cognitoId);

    boolean existsByEmail(String email);
}
