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

    // TODO: Challenge 3 - Add discount coupon support
    //   - SAVE10 should apply a 10% discount
    //   - SAVE20 should apply a 20% discount
    //   - Invalid coupon codes should throw an exception
}
