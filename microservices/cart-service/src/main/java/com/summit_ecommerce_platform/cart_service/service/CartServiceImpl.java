package com.summit_ecommerce_platform.cart_service.service;

import com.summit_ecommerce_platform.cart_service.exception.CustomException;
import com.summit_ecommerce_platform.cart_service.model.Cart;
import com.summit_ecommerce_platform.cart_service.repository.CartRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CartServiceImpl implements CartService {

    private static final Logger LOGGER = LoggerFactory.getLogger(CartServiceImpl.class);
    private final CartRepository cartRepository;

    @Override
    public List<Cart> getAllCarts() {
        try {
            LOGGER.info("Fetching all carts");
            return cartRepository.findAll();
        } catch (Exception e) {
            LOGGER.error("Error fetching carts", e);
            throw new CustomException("Error retrieving carts");
        }
    }

    @Override
    public Cart createCart(Cart cart) {
        try {
            LOGGER.info("Creating cart: {}", cart);
            Cart saved = cartRepository.save(cart);
            LOGGER.info("Cart created with ID: {}", saved.getCartId());
            return saved;
        } catch (Exception e) {
            LOGGER.error("Error saving cart", e);
            throw new CustomException("Error saving cart");
        }
    }

    @Override
    public List<Cart> getCartsByUserId(Long userId) {
        try {
            LOGGER.info("Fetching carts for user ID: {}", userId);
            return cartRepository.findByUserId(userId);
        } catch (Exception e) {
            LOGGER.error("Error fetching carts for userId: {}", userId, e);
            throw new CustomException("Error fetching carts for userId: " + userId);
        }
    }

    @Override
    public Cart getCartById(Long cartId) {
        try {
            LOGGER.info("Fetching cart by ID: {}", cartId);
            return cartRepository.findById(cartId)
                    .orElseThrow(() -> new CustomException("Cart not found with ID: " + cartId));
        } catch (CustomException e) {
            throw e;
        } catch (Exception e) {
            LOGGER.error("Error fetching cart by ID: {}", cartId, e);
            throw new CustomException("Error fetching cart with ID: " + cartId);
        }
    }

    @Override
    public Cart updateCart(Long cartId, Cart updatedCart) {
        try {
            LOGGER.info("Updating cart ID: {}", cartId);
            Cart existing = cartRepository.findById(cartId)
                    .orElseThrow(() -> new CustomException("Cart not found with ID: " + cartId));

            existing.setProductId(updatedCart.getProductId());
            existing.setQuantity(updatedCart.getQuantity());
            // userId is intentionally not updated — cart belongs to the original user

            Cart saved = cartRepository.save(existing);
            LOGGER.info("Cart updated with ID: {}", saved.getCartId());
            return saved;
        } catch (CustomException e) {
            throw e;
        } catch (Exception e) {
            LOGGER.error("Error updating cart ID: {}", cartId, e);
            throw new CustomException("Error updating cart with ID: " + cartId);
        }
    }

    @Override
    public void deleteCart(Long cartId) {
        try {
            LOGGER.info("Deleting cart ID: {}", cartId);
            if (!cartRepository.existsById(cartId)) {
                throw new CustomException("Cart not found with ID: " + cartId);
            }
            cartRepository.deleteById(cartId);
            LOGGER.info("Cart deleted with ID: {}", cartId);
        } catch (CustomException e) {
            throw e;
        } catch (Exception e) {
            LOGGER.error("Error deleting cart ID: {}", cartId, e);
            throw new CustomException("Error deleting cart with ID: " + cartId);
        }
    }
}