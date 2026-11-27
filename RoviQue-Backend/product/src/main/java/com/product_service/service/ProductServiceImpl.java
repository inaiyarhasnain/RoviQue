package com.product_service.service;

import com.product_service.dto.ProductDto;
import com.product_service.entity.Product;
import com.product_service.mapper.ProductMapper;
import com.product_service.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
/**
 * Application service that coordinates ProductServiceImpl business operations.
 */
public class ProductServiceImpl implements ProductService{

    private ProductRepository productRepository;

    // Creates this ProductServiceImpl with its required collaborators.
    public ProductServiceImpl(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    // Searches the managed data using the supplied criteria.
    public List<ProductDto> searchProducts(String keyword) {
        // Query matching entities first, then keep database entities out of the API layer.
        List<Product> products = productRepository.searchProducts(keyword);
        List<ProductDto> productDtos = new ArrayList<>();

        // Map each result so nested product data follows the DTO contract.
        for(Product p:products){
            productDtos.add(ProductMapper.convertProductToDto(p));
        }
        return productDtos;
    }
}
