package com.summit_ecommerce_platform.product_service.controller;

import com.summit_ecommerce_platform.product_service.model.Category;
import com.summit_ecommerce_platform.product_service.service.CategoryService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

import static com.summit_ecommerce_platform.product_service.utils.Constants.PRODUCT_BASE_URL;

@RestController
@RequestMapping(PRODUCT_BASE_URL + "/categories")
public class CategoryController extends AbstractController {

    private final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    @GetMapping
    public ResponseEntity<?> getAllCategories() {
        try {
            List<Category> categories = categoryService.getAllCategories();
            return createSuccessResponseWithData("Categories fetched successfully", categories, HttpStatus.OK);
        } catch (Exception e) {
            logger.error("Failed to load categories", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/{categoryId}")
    public ResponseEntity<?> getCategoryById(@PathVariable Long categoryId) {
        try {
            Category category = categoryService.getCategoryById(categoryId);
            return createSuccessResponseWithData("Category fetched successfully", category, HttpStatus.OK);
        } catch (Exception e) {
            logger.error("Failed to fetch category by ID", e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/")
    public ResponseEntity<?> createCategory(@RequestBody Category category) {
        try {
            Category created = categoryService.createCategory(category);
            return createSuccessResponseWithData("Category created successfully", created, HttpStatus.CREATED);
        } catch (Exception e) {
            logger.error("Failed to create category", e);
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", e.getMessage()));
        }
    }

}
