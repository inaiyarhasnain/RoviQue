package com.product_service.controller;

import com.product_service.dto.ApiResponse;
import com.product_service.dto.CategoryDto;
import com.product_service.dto.ProductDto;
import com.product_service.service.CategoryService;
import com.product_service.service.ProductService;
import com.product_service.service.S3Service;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/v1/product")
/**
 * REST controller that exposes the ProductController HTTP API.
 */
public class ProductController {

    private CategoryService categoryService;
    private ProductService productService;
    private S3Service s3Service;

    // Creates this ProductController with its required collaborators.
    public ProductController(CategoryService categoryService, ProductService productService, S3Service s3Service) {
        this.categoryService = categoryService;
        this.productService = productService;
        this.s3Service = s3Service;
    }

    @PostMapping("/add")
    // Adds the requested data to the managed state.
    public ResponseEntity<ApiResponse<String>> addProduct(){
        ApiResponse<String> response = new ApiResponse<>();
        response.setMessage("Successful");
        response.setStatus(201);
        response.setData("Product has been added.");
        return new ResponseEntity<>(response,HttpStatus.CREATED);
    }

    @GetMapping("/list/categories")
    // Returns the current value needed by the caller.
    public ResponseEntity<ApiResponse<List<CategoryDto>>> getCategories(){
        // The service maps persistence entities into the API-safe category representation.
        List<CategoryDto> categoriesDto = categoryService.findAll();
        ApiResponse<List<CategoryDto>> response = new ApiResponse<>();
        // Build a consistent envelope for either a populated or empty lookup result.
        if(categoriesDto!=null){
            response.setMessage("All categories data fetched.");
            response.setStatus(200);
            response.setData(categoriesDto);
            return new ResponseEntity<>(response, HttpStatus.OK);
        }
        response.setMessage("No categories data found.");
        response.setStatus(500);
        response.setData(null);
        return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
    }

    @GetMapping("/list/search")
    // Searches the managed data using the supplied criteria.
    public ResponseEntity<ApiResponse<List<ProductDto>>> searchProducts(
            @RequestParam String keyword
    ){
        // Delegate keyword matching to the product service and wrap its DTO result.
        List<ProductDto> productDtos = productService.searchProducts(keyword);
        ApiResponse<List<ProductDto>> response = new ApiResponse<>();
        if(productDtos!=null){
            response.setMessage("All data fetched.");
            response.setStatus(200);
            response.setData(productDtos);
            return new ResponseEntity<>(response, HttpStatus.OK);
        }
        response.setMessage("No data found.");
        response.setStatus(500);
        response.setData(null);
        return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
    }

    @PostMapping("/upload")
    // Uploads supplied content and records the resulting resource.
    public ResponseEntity<?> uploadImage(
            @RequestParam("file") MultipartFile[] file,
            @RequestParam("brandId") int brandId
    ) {
        // Reject an empty multipart request before allocating S3 resources.
        if (file==null || file.length==0) {
            return ResponseEntity.badRequest().body("Please select an image");
        }
        try {
            List<String> response = s3Service.uploadImage(file,brandId);
            return ResponseEntity.ok(response);

        } catch (IOException e) {
            // Convert S3/file transfer failures into an HTTP response instead of exposing an exception.
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Image upload failed");
        }
    }
}

