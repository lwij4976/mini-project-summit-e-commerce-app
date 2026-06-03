package com.summit_ecommerce_platform.user_service.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.summit_ecommerce_platform.user_service.dto.UserCreateRequest;
import com.summit_ecommerce_platform.user_service.model.User;
import com.summit_ecommerce_platform.user_service.service.UserService;
import static com.summit_ecommerce_platform.user_service.utils.Constants.USER_BASE_URL;

@RestController
@RequestMapping(USER_BASE_URL)
public class UserController extends AbstractController {

    private final UserService userService;

    @Autowired
    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping
    public ResponseEntity<?> createUser(@RequestBody UserCreateRequest request) {
        try {
            logRequest("Create user", request.getEmail());
            User user = userService.createUser(
                    request.getEmail(),
                    request.getCognitoId(),
                    request.getRole(),
                    request.getName()
            );
            return createSuccessResponseWithData("User created successfully", user, HttpStatus.CREATED);
        } catch (Exception e) {
            logger.error("Failed to create user", e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/{email}")
    public ResponseEntity<?> getUserByEmail(@PathVariable String email) {
        try {
            logRequest("Get user by email", email);
            User user = userService.getUserByEmail(email);
            return createSuccessResponseWithData("User fetched successfully", user, HttpStatus.OK);
        } catch (Exception e) {
            logger.error("Failed to fetch user by email", e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<?> getUserByEmailLegacy(@PathVariable String email) {
        try {
            logRequest("Get user by email (legacy)", email);
            User user = userService.getUserByEmail(email);
            return createSuccessResponseWithData("User fetched successfully", user, HttpStatus.OK);
        } catch (Exception e) {
            logger.error("Failed to fetch user by email (legacy)", e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/cognito/{cognitoId}")
    public ResponseEntity<?> getUserByCognitoId(@PathVariable String cognitoId) {
        try {
            logRequest("Get user by cognito ID", cognitoId);
            User user = userService.getUserByCognitoId(cognitoId);
            return createSuccessResponseWithData("User fetched successfully", user, HttpStatus.OK);
        } catch (Exception e) {
            logger.error("Failed to fetch user by cognito ID", e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{email}/login")
    public ResponseEntity<?> updateLastLogin(@PathVariable String email) {
        try {
            logRequest("Update last login", email);
            User user = userService.updateLastLogin(email);
            return createSuccessResponseWithData("Last login updated successfully", user, HttpStatus.OK);
        } catch (Exception e) {
            logger.error("Failed to update last login", e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", e.getMessage()));
        }
    }
}