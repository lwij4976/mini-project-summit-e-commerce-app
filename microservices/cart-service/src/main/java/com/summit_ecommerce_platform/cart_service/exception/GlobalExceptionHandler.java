package com.summit_ecommerce_platform.cart_service.exception;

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
    public ResponseEntity<ErrorResponse> handleGenericException(Exception ex, WebRequest request) {
        LOGGER.error("Unexpected error occurred: {} - {}", ex.getMessage(), request.getDescription(false), ex);
        return new ResponseEntity<>(new ErrorResponse(
                ex.getMessage(),
                request.getDescription(false),
                "INTERNAL_SERVER_ERROR"),
                HttpStatus.INTERNAL_SERVER_ERROR);
    }

    @ExceptionHandler(CustomException.class)
    public ResponseEntity<ErrorResponse> handleCustomException(CustomException ex, WebRequest request) {
        LOGGER.warn("Custom exception occurred: {} - {}", ex.getMessage(), request.getDescription(false));
        return new ResponseEntity<>(new ErrorResponse(
                ex.getMessage(),
                request.getDescription(false),
                "CUSTOM_EXCEPTION"),
                HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErrorResponse> handleHttpMessageNotReadable(HttpMessageNotReadableException ex, WebRequest request) {
        String cause = ex.getCause() != null ? ex.getCause().getMessage() : ex.getMessage();
        LOGGER.error("Malformed request body: {} - {}", cause, request.getDescription(false));
        return new ResponseEntity<>(new ErrorResponse(
                "Invalid request format: " + cause,
                request.getDescription(false),
                "MALFORMED_REQUEST"),
                HttpStatus.BAD_REQUEST);
    }
}