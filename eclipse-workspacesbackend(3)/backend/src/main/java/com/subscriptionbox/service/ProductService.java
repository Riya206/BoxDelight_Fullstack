package com.subscriptionbox.service;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.subscriptionbox.entity.Product;
import com.subscriptionbox.repository.ProductRepository;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    public Product addProduct(Product product) {

        return productRepository.save(product);
    }

    public List<Product> getAllProducts() {

        return productRepository.findAll();
    }
    public void deleteProduct(String id) {

        productRepository.deleteById(id);
    }

    public Product updateProductStatus(String id, String status) {

        Product product = productRepository
                .findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        product.setStatus(status);
        return productRepository.save(product);
    }
}
