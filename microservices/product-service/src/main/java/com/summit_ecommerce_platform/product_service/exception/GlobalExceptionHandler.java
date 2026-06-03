package com.summit_ecommerce_platform.product_service.exception;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;

@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger LOGGER = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGeneralException(Exception ex, WebRequest request) {
        LOGGER.error("Unhandled exception: {}", ex.getMessage(), ex);
        return new ResponseEntity<>(new ErrorResponse(
                ex.getMessage(),
                request.getDescription(false),
                "INTERNAL_SERVER_ERROR"),
                HttpStatus.INTERNAL_SERVER_ERROR);
    }

    @ExceptionHandler(ProductNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleProductNotFound(ProductNotFoundException ex, WebRequest request) {
        LOGGER.warn("Product not found: {}", ex.getMessage());
        return new ResponseEntity<>(new ErrorResponse(
                ex.getMessage(),
                request.getDescription(false),
                "PRODUCT_NOT_FOUND"),
                HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(ProductUpdateException.class)
    public ResponseEntity<ErrorResponse> handleProductUpdate(ProductUpdateException ex, WebRequest request) {
        LOGGER.error("Product update error: {}", ex.getMessage(), ex);
        return new ResponseEntity<>(new ErrorResponse(
                ex.getMessage(),
                request.getDescription(false),
                "PRODUCT_UPDATE_FAILED"),
                HttpStatus.INTERNAL_SERVER_ERROR);
    }

    @ExceptionHandler(CustomException.class)
    public ResponseEntity<ErrorResponse> handleCustom(CustomException ex, WebRequest request) {
        LOGGER.warn("Custom exception: {}", ex.getMessage());
        return new ResponseEntity<>(new ErrorResponse(
                ex.getMessage(),
                request.getDescription(false),
                "CUSTOM_ERROR"),
                HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErrorResponse> handleMalformedRequest(HttpMessageNotReadableException ex, WebRequest request) {
        String message = ex.getCause() != null ? ex.getCause().getMessage() : ex.getMessage();
        LOGGER.error("Malformed request: {}", message);
        return new ResponseEntity<>(new ErrorResponse(
                "Invalid request format: " + message,
                request.getDescription(false),
                "MALFORMED_REQUEST"),
                HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(UnauthorizedUserException.class)
    public ResponseEntity<ErrorResponse> handleUnauthorizedUser(UnauthorizedUserException ex, WebRequest request) {
        LOGGER.warn("Unauthorized access: {} - Details: {}", ex.getMessage(), request.getDescription(false));
        return new ResponseEntity<>(new ErrorResponse(
                ex.getMessage(),
                request.getDescription(false),
                "UNAUTHORIZED_ACCESS"),
                HttpStatus.FORBIDDEN);
    }

}
