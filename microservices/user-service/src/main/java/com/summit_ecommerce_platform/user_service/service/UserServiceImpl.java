package com.summit_ecommerce_platform.user_service.service;

import java.time.LocalDateTime;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import com.summit_ecommerce_platform.user_service.exception.CustomException;
import com.summit_ecommerce_platform.user_service.exception.UserNotFoundException;
import com.summit_ecommerce_platform.user_service.exception.UserUpdateException;
import com.summit_ecommerce_platform.user_service.model.User;
import com.summit_ecommerce_platform.user_service.repository.UserRepository;

@Service
public class UserServiceImpl implements UserService {

    private static final Logger LOGGER = LoggerFactory.getLogger(UserServiceImpl.class);
    private final UserRepository userRepository;

    public UserServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public User createUser(String email, String cognitoId, String role, String name) {
        try {
            LOGGER.info("Creating new user: {}", email);

            if (userRepository.existsByEmail(email)) {
                LOGGER.warn("User already exists with email: {}", email);
                throw new UserUpdateException("User already exists with email: " + email);
            }

            User user = new User();
            user.setEmail(email);
            user.setCognitoId(cognitoId);
            user.setRole(role != null ? role : "USER");
            user.setName(name);
            user.setLastLogin(LocalDateTime.now());

            User saved = userRepository.save(user);
            LOGGER.info("User created successfully with ID: {}", saved.getId());
            return saved;
        } catch (UserUpdateException e) {
            throw e;
        } catch (Exception e) {
            LOGGER.error("Error creating user: {}", email, e);
            throw new CustomException("Failed to create user: " + e.getMessage());
        }
    }

    @Override
    public User getUserByEmail(String email) {
        try {
            LOGGER.info("Fetching user by email: {}", email);
            return userRepository.findByEmail(email)
                    .orElseThrow(() -> {
                        LOGGER.warn("User not found with email: {}", email);
                        return new UserNotFoundException("User not found with email: " + email);
                    });
        } catch (UserNotFoundException e) {
            throw e;
        } catch (Exception e) {
            LOGGER.error("Error fetching user by email: {}", email, e);
            throw new CustomException("Failed to fetch user: " + e.getMessage());
        }
    }

    @Override
    public User getUserByCognitoId(String cognitoId) {
        try {
            LOGGER.info("Fetching user by cognito ID: {}", cognitoId);
            return userRepository.findByCognitoId(cognitoId)
                    .orElseThrow(() -> {
                        LOGGER.warn("User not found with cognito ID: {}", cognitoId);
                        return new UserNotFoundException("User not found with cognito ID: " + cognitoId);
                    });
        } catch (UserNotFoundException e) {
            throw e;
        } catch (Exception e) {
            LOGGER.error("Error fetching user by cognito ID: {}", cognitoId, e);
            throw new CustomException("Failed to fetch user: " + e.getMessage());
        }
    }

    @Override
    public User updateLastLogin(String email) {
        try {
            LOGGER.info("Updating last login for user: {}", email);
            User user = getUserByEmail(email);
            user.setLastLogin(LocalDateTime.now());

            User updated = userRepository.save(user);
            LOGGER.info("Last login updated successfully for user: {}", email);
            return updated;
        } catch (UserNotFoundException e) {
            throw e;
        } catch (Exception e) {
            LOGGER.error("Error updating last login for user: {}", email, e);
            throw new UserUpdateException("Failed to update last login: " + e.getMessage());
        }
    }

    @Override
    public boolean existsByEmail(String email) {
        try {
            LOGGER.info("Checking if user exists by email: {}", email);
            boolean exists = userRepository.existsByEmail(email);
            LOGGER.info("User exists check for email {}: {}", email, exists);
            return exists;
        } catch (Exception e) {
            LOGGER.error("Error checking user existence by email: {}", email, e);
            throw new CustomException("Failed to check user existence: " + e.getMessage());
        }
    }
}
