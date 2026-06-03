package com.summit_ecommerce_platform.cart_service.controller;

import com.summit_ecommerce_platform.cart_service.model.Cart;
import com.summit_ecommerce_platform.cart_service.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import static com.summit_ecommerce_platform.cart_service.utils.Constants.CART_BASE_URL;

@RestController
@RequestMapping(CART_BASE_URL)
@RequiredArgsConstructor
public class CartController extends AbstractController {

    private final CartService cartService;

    // GET /api/v1/carts  and  /api/v1/carts/
    @GetMapping({"", "/"})
    public ResponseEntity<?> getAllCarts() {
        logRequest("GET ALL CARTS");
        List<Cart> carts = cartService.getAllCarts();
        return createSuccessResponse("Carts fetched successfully", carts, HttpStatus.OK);
    }

    // POST /api/v1/carts  and  /api/v1/carts/
    @PostMapping({"", "/"})
    public ResponseEntity<?> createCart(@RequestBody Cart cart) {
        logRequest("CREATE CART", cart);
        Cart created = cartService.createCart(cart);
        return createSuccessResponse("Cart created successfully", created, HttpStatus.CREATED);
    }

    // GET /api/v1/carts/user/{userId}
    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getCartsByUserId(@PathVariable Long userId) {
        logRequest("GET CARTS BY USER ID", userId);
        List<Cart> carts = cartService.getCartsByUserId(userId);
        return createSuccessResponse("Carts fetched for user successfully", carts, HttpStatus.OK);
    }

    // GET /api/v1/carts/{cartId}
    @GetMapping("/{cartId}")
    public ResponseEntity<?> getCartById(@PathVariable Long cartId) {
        logRequest("GET CART BY ID", cartId);
        Cart cart = cartService.getCartById(cartId);
        return createSuccessResponse("Cart fetched successfully", cart, HttpStatus.OK);
    }

    // PUT /api/v1/carts/{cartId}
    @PutMapping("/{cartId}")
    public ResponseEntity<?> updateCart(@PathVariable Long cartId, @RequestBody Cart cart) {
        logRequest("UPDATE CART", cartId);
        Cart updated = cartService.updateCart(cartId, cart);
        return createSuccessResponse("Cart updated successfully", updated, HttpStatus.OK);
    }

    // DELETE /api/v1/carts/{cartId}
    @DeleteMapping("/{cartId}")
    public ResponseEntity<?> deleteCart(@PathVariable Long cartId) {
        logRequest("DELETE CART", cartId);
        cartService.deleteCart(cartId);
        return createSuccessResponse("Cart deleted successfully", null, HttpStatus.OK);
    }
}