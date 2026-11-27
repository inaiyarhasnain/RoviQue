package com.product_service.service;

import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

/**
 * Application service that coordinates S3Service business operations.
 */
public interface S3Service {
    // Uploads supplied content and records the resulting resource.
    public List<String> uploadImage(MultipartFile[] file, int brandId) throws IOException;
}
