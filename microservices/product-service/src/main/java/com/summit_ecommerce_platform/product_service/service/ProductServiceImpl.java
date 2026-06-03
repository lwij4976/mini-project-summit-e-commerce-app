package com.summit_ecommerce_platform.product_service.service;

import com.summit_ecommerce_platform.product_service.Enums.ProductStatus;
import com.summit_ecommerce_platform.product_service.exception.CustomException;
import com.summit_ecommerce_platform.product_service.exception.ProductNotFoundException;
import com.summit_ecommerce_platform.product_service.exception.ProductUpdateException;
import com.summit_ecommerce_platform.product_service.model.Product;
import com.summit_ecommerce_platform.product_service.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private static final Logger LOGGER = LoggerFactory.getLogger(ProductServiceImpl.class);
    private final ProductRepository productRepository;

    @Override
    public List<Product> getAllProducts() {
        try {
            return productRepository.findAll();
        } catch (Exception e) {
            LOGGER.error("Error fetching products", e);
            throw new CustomException("Failed to fetch products: " + e.getMessage());
        }
    }

    @Override
    public Product getProductById(Long id) {
        try {
            return productRepository.findById(id)
                    .orElseThrow(() -> {
                        LOGGER.warn("Product not found with ID: {}", id);
                        return new ProductNotFoundException("Product not found with id: " + id);
                    });
        } catch (Exception e) {
            LOGGER.error("Error fetching product by ID: {}", id, e);
            throw new CustomException("Failed to fetch product: " + e.getMessage());
        }
    }

    @Override
    public Product createProduct(Product product) {
        try {
            LOGGER.info("Creating new product: {}", product.getName());
            product.setStatus(ProductStatus.PENDING);
            Product saved = productRepository.save(product);
            LOGGER.info("Product created successfully with ID: {}", saved.getId());
            return saved;
        } catch (Exception e) {
            LOGGER.error("Error creating product: {}", product.getName(), e);
            throw new CustomException("Failed to create product: " + e.getMessage());
        }
    }

    @Override
    public Product updateProduct(Long id, Product updatedProduct) {
        try {
            LOGGER.info("Updating product with ID: {}", id);
            Product existing = productRepository.findById(id)
                    .orElseThrow(() -> {
                        LOGGER.warn("Product not found with ID: {}", id);
                        return new ProductNotFoundException("Product not found with id: " + id);
                    });

            existing.setName(updatedProduct.getName());
            existing.setPrice(updatedProduct.getPrice());
            existing.setQuantity(updatedProduct.getQuantity());
            existing.setDescription(updatedProduct.getDescription());
            existing.setImageUrl(updatedProduct.getImageUrl());
            existing.setStatus(updatedProduct.getStatus());
            existing.setSupplierId(updatedProduct.getSupplierId());
            existing.setCategoryId(updatedProduct.getCategoryId());
            existing.setApprovedDataStewardId(updatedProduct.getApprovedDataStewardId());

            Product updated = productRepository.save(existing);
            LOGGER.info("Product updated successfully. ID: {}", updated.getId());
            return updated;
        } catch (Exception e) {
            LOGGER.error("Error updating product with ID: {}", id, e);
            throw new ProductUpdateException("Failed to update product: " + e.getMessage());
        }
    }

    // ✅ New — handles approve/reject status changes
    @Override
    public Product updateProductStatus(Long id, ProductStatus status) {
        try {
            LOGGER.info("Updating status of product ID: {} to {}", id, status);
            Product existing = productRepository.findById(id)
                    .orElseThrow(() -> {
                        LOGGER.warn("Product not found with ID: {}", id);
                        return new ProductNotFoundException("Product not found with id: " + id);
                    });

            existing.setStatus(status);

            Product updated = productRepository.save(existing);
            LOGGER.info("Product status updated successfully. ID: {}", updated.getId());
            return updated;
        } catch (Exception e) {
            LOGGER.error("Error updating status for product ID: {}", id, e);
            throw new ProductUpdateException("Failed to update product status: " + e.getMessage());
        }
    }

    @Override
    public void deleteProduct(Long id) {
        try {
            LOGGER.info("Deleting product with ID: {}", id);
            Product product = productRepository.findById(id)
                    .orElseThrow(() -> {
                        LOGGER.warn("Product not found for deletion. ID: {}", id);
                        return new ProductNotFoundException("Product not found with id: " + id);
                    });

            productRepository.delete(product);
            LOGGER.info("Product deleted successfully. ID: {}", id);
        } catch (Exception e) {
            LOGGER.error("Error deleting product with ID: {}", id, e);
            throw new ProductUpdateException("Failed to delete product: " + e.getMessage());
        }
    }
}