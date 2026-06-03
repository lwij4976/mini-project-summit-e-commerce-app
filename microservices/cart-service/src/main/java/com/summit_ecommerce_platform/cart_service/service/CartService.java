package com.summit_ecommerce_platform.cart_service.service;

import com.summit_ecommerce_platform.cart_service.model.Cart;
import java.util.List;

public interface CartService {
    List<Cart> getAllCarts();
    Cart createCart(Cart cart);
    List<Cart> getCartsByUserId(Long userId);
    Cart getCartById(Long cartId);
    Cart updateCart(Long cartId, Cart cart);
    void deleteCart(Long cartId);
}