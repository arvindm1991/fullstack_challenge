package com.example.ecommerce.controller;

import com.example.ecommerce.service.ProductService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:5173")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // TODO: Challenge 1 - Create a GET endpoint that returns a list of all products
    //   - Use the productService to fetch products
    //   - Return them as JSON
}
