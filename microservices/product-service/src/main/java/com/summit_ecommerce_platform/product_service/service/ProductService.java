package com.summit_ecommerce_platform.product_service.service;

import com.summit_ecommerce_platform.product_service.Enums.ProductStatus;
import com.summit_ecommerce_platform.product_service.model.Product;

import java.util.List;

public interface ProductService {
    List<Product> getAllProducts();

    Product getProductById(Long id);

    Product createProduct(Product product);

    Product updateProduct(Long id, Product updatedProduct);

    // ✅ Added — handles approve/reject status changes
    Product updateProductStatus(Long id, ProductStatus status);

    void deleteProduct(Long id);
}