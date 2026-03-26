package com.example.ecommerce.model;

/**
 * DTO for incoming order requests from the frontend.
 */
public class OrderRequest {

    private Long productId;
    private Integer quantity;
    private String discountCode;

    public OrderRequest() {}

    public Long getProductId() {
        return productId;
    }

    public void setProductId(Long productId) {
        this.productId = productId;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public String getDiscountCode() {
        return discountCode;
    }

    public void setDiscountCode(String discountCode) {
        this.discountCode = discountCode;
    }
}
