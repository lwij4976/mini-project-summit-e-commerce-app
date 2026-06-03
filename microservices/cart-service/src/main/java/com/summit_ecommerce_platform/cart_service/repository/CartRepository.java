package com.summit_ecommerce_platform.cart_service.repository;

import com.summit_ecommerce_platform.cart_service.model.Cart;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CartRepository extends JpaRepository<Cart, Long> {
    List<Cart> findByUserId(Long userId);
}
