package com.summit_ecommerce_platform.product_service.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.Map;
public abstract class AbstractController {

    protected final Logger logger = LoggerFactory.getLogger(getClass());

    protected void logRequest(String action, Object... details) {
        logger.info("{} request received with details: {}", action, details);
    }

    protected ResponseEntity<?> createSuccessResponse(String message, HttpStatus status) {
        return ResponseEntity.status(status).body(Map.of("message", message));
    }

    protected ResponseEntity<?> createSuccessResponseWithData(String message, Object data, HttpStatus status) {
        return ResponseEntity.status(status).body(Map.of("message", message, "data", data));
    }
}