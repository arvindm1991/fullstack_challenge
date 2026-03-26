package com.example.ecommerce.service;

import com.example.ecommerce.model.Order;
import com.example.ecommerce.model.OrderRequest;
import com.example.ecommerce.repository.OrderRepository;
import com.example.ecommerce.repository.ProductRepository;
import org.springframework.stereotype.Service;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;

    public OrderService(OrderRepository orderRepository, ProductRepository productRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
    }

    // TODO: Challenge 2 - Implement a method to create an order
    //   - Validate that the product exists
    //   - Check available quantity is sufficient
    //   - Calculate total price (listing price × quantity)
    //   - Reduce the product's available quantity
    //   - Save and return the order

    // TODO: Challenge 3 (Hard) - Refactor to support a shopping cart with multiple items and coupons
    //   - Create an OrderItem entity (id, productId, quantity, unitPrice) with @ManyToOne to Order
    //   - Refactor this method to accept a list of items instead of a single productId/quantity
    //   - Validate stock for EVERY item in the cart
    //   - Reduce available quantity for all items transactionally
    //   - Calculate cart total across all items
    //   - Apply discount coupons to the total: SAVE10 → 10% off, SAVE20 → 20% off
    //   - Invalid coupon codes should throw an exception
}
