package com.summit_ecommerce_platform.product_service.model;

import com.summit_ecommerce_platform.product_service.Enums.ProductStatus;
import jakarta.persistence.*;
import lombok.*;
import com.fasterxml.jackson.annotation.JsonProperty;


@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "products")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @JsonProperty("id")
    private Long id;

    @JsonProperty("name")
    @Column(nullable = false)
    private String name;

    @JsonProperty("price")
    @Column(nullable = false)
    private Double price;

    @JsonProperty("description")
    @Column(nullable = true)
    private String description;

    @JsonProperty("quantity")
    @Column(nullable = false)
    private Integer quantity;

    @Column(name = "category_id", nullable = false)
    @JsonProperty("categoryId")
    private Long categoryId;

    @Column(name = "image_url")
    @JsonProperty("imageUrl")
    private String imageUrl;

    @JsonProperty("status")
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ProductStatus status;

    @Column(name = "supplier_id", nullable = false)
    @JsonProperty("supplierId")
    private String supplierId;

    @Column(name = "approved_data_steward_id", nullable = true)
    @JsonProperty("approvedDataStewardId")
    private String approvedDataStewardId;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Double getPrice() {
        return price;
    }

    public void setPrice(Double price) {
        this.price = price;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public Long getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(Long categoryId) {
        this.categoryId = categoryId;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public ProductStatus getStatus() {
        return status;
    }

    public void setStatus(ProductStatus status) {
        this.status = status;
    }

    public String getSupplierId() {
        return supplierId;
    }

    public void setSupplierId(String supplierId) {
        this.supplierId = supplierId;
    }

    public String getApprovedDataStewardId() {
        return approvedDataStewardId;
    }

    public void setApprovedDataStewardId(String approvedDataStewardId) {
        this.approvedDataStewardId = approvedDataStewardId;
    }
}
