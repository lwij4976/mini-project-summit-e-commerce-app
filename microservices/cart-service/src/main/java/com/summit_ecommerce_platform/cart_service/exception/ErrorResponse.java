package com.summit_ecommerce_platform.cart_service.exception;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ErrorResponse {
    private String message;
    private String description;
    private String errorCode;
    // Removed manual constructor — @AllArgsConstructor generates the same one
}