package com.summit_ecommerce_platform.user_service.service;

import com.summit_ecommerce_platform.user_service.model.User;

public interface UserService {
    User createUser(String email, String cognitoId, String role, String name);

    User getUserByEmail(String email);

    User getUserByCognitoId(String cognitoId);

    User updateLastLogin(String email);

    boolean existsByEmail(String email);
}
