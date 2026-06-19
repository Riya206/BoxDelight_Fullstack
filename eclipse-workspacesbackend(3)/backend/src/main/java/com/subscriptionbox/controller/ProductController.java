package com.subscriptionbox.controller;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.subscriptionbox.entity.Product;
import com.subscriptionbox.service.ProductService;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin(origins = {
	    "http://localhost:5175",
	    "http://localhost:5176"
	})
@RestController
public class ProductController {
	

    @Autowired
    private ProductService productService;

    @PostMapping("/products")
    public Product addProduct(
            @RequestBody Product product
    ) {

        return productService.addProduct(product);
    }

    @GetMapping("/products")
    public List<Product> getAllProducts() {

        return productService.getAllProducts();
    }
    @DeleteMapping("/products/{id}")
    public void deleteProduct(
    		@PathVariable String id
    ) {

        productService.deleteProduct(id);
    }

    @PutMapping("/products/{id}/status")
    public Product updateProductStatus(
            @PathVariable String id,
            @RequestParam String status
    ) {

        return productService.updateProductStatus(id, status);
    }
}
