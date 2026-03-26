package com.example.ecommerce.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(name = "image_url")
    private String imageUrl;

    @Column(name = "internal_price")
    private BigDecimal internalPrice;

    @Column(name = "listing_price")
    private BigDecimal listingPrice;

    @Column(name = "available_quantity")
    private Integer availableQuantity;

    public Product() {}

    public Product(String name, String imageUrl, BigDecimal internalPrice, BigDecimal listingPrice, Integer availableQuantity) {
        this.name = name;
        this.imageUrl = imageUrl;
        this.internalPrice = internalPrice;
        this.listingPrice = listingPrice;
        this.availableQuantity = availableQuantity;
    }

    // Getters and Setters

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

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public BigDecimal getInternalPrice() {
        return internalPrice;
    }

    public void setInternalPrice(BigDecimal internalPrice) {
        this.internalPrice = internalPrice;
    }

    public BigDecimal getListingPrice() {
        return listingPrice;
    }

    public void setListingPrice(BigDecimal listingPrice) {
        this.listingPrice = listingPrice;
    }

    public Integer getAvailableQuantity() {
        return availableQuantity;
    }

    public void setAvailableQuantity(Integer availableQuantity) {
        this.availableQuantity = availableQuantity;
    }
}
