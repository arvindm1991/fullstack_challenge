package com.example.ecommerce.controller;

import com.example.ecommerce.service.OrderService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:5173")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // TODO: Challenge 2 - Create a POST endpoint to place an order
    //   - Accept an OrderRequest as the request body
    //   - Use the orderService to process the order
    //   - Return the created Order
    //   - Handle errors (product not found, insufficient stock) with appropriate HTTP status codes

    // TODO: Challenge 3 - Make sure the endpoint handles the discountCode from OrderRequest
}
