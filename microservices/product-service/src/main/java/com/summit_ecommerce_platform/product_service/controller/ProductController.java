package com.summit_ecommerce_platform.product_service.controller;

import com.summit_ecommerce_platform.product_service.Enums.ProductStatus;
import com.summit_ecommerce_platform.product_service.model.Product;
import com.summit_ecommerce_platform.product_service.service.ProductService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

import static com.summit_ecommerce_platform.product_service.utils.Constants.PRODUCT_BASE_URL;

@RestController
@RequestMapping(PRODUCT_BASE_URL)
public class ProductController extends AbstractController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping("/")
    public ResponseEntity<?> getAllProducts() {
        try {
            List<Product> products = productService.getAllProducts();
            return createSuccessResponseWithData("Products fetched successfully", products, HttpStatus.OK);
        } catch (Exception e) {
            logger.error("Failed to load products", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/{productId}")
    public ResponseEntity<?> getProductById(@PathVariable Long productId) {
        try {
            Product product = productService.getProductById(productId);
            return createSuccessResponseWithData("Product fetched successfully", product, HttpStatus.OK);
        } catch (Exception e) {
            logger.error("Failed to fetch product by ID", e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/")
    public ResponseEntity<?> createProduct(@RequestBody Product product) {
        try {
            Product created = productService.createProduct(product);
            return createSuccessResponseWithData("Product created successfully", created, HttpStatus.CREATED);
        } catch (Exception e) {
            logger.error("Failed to create product", e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{productId}")
    public ResponseEntity<?> updateProduct(@PathVariable Long productId, @RequestBody Product updatedProduct) {
        try {
            Product updated = productService.updateProduct(productId, updatedProduct);
            return createSuccessResponseWithData("Product updated successfully", updated, HttpStatus.OK);
        } catch (Exception e) {
            logger.error("Failed to update product", e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    // ✅ New — handles status updates (approve/reject) from BFF PATCH /:id
    @PatchMapping("/{productId}")
    public ResponseEntity<?> updateProductStatus(
            @PathVariable Long productId,
            @RequestBody Map<String, String> body) {
        try {
            String statusStr = body.get("status");
            if (statusStr == null) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(Map.of("error", "status field is required"));
            }

            ProductStatus newStatus = ProductStatus.valueOf(statusStr.toUpperCase());
            Product updated = productService.updateProductStatus(productId, newStatus);
            return createSuccessResponseWithData("Product status updated successfully", updated, HttpStatus.OK);
        } catch (IllegalArgumentException e) {
            logger.error("Invalid status value", e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", "Invalid status value"));
        } catch (Exception e) {
            logger.error("Failed to update product status", e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{productId}")
    public ResponseEntity<?> deleteProduct(@PathVariable Long productId) {
        try {
            productService.deleteProduct(productId);
            return createSuccessResponse("Product deleted successfully", HttpStatus.OK);
        } catch (Exception e) {
            logger.error("Failed to delete product", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", e.getMessage()));
        }
    }
}