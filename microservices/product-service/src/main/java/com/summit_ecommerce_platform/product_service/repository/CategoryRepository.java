package com.summit_ecommerce_platform.product_service.repository;

import com.summit_ecommerce_platform.product_service.model.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
}
