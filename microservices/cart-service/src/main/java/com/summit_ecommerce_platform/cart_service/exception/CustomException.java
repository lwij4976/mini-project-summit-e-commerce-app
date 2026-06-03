package com.summit_ecommerce_platform.cart_service.exception;

public class CustomException extends RuntimeException {
    public CustomException() {
        super("An unexpected error occurred");
    }

    public CustomException(String message) {
        super(message);
    }
}
