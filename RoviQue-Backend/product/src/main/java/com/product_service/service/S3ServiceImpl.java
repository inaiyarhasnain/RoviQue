package com.product_service.service;

import com.product_service.entity.Brand;
import com.product_service.entity.Images;
import com.product_service.repository.BrandRepository;
import com.product_service.repository.ImagesRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service
/**
 * Application service that coordinates S3ServiceImpl business operations.
 */
public class S3ServiceImpl implements S3Service{

    private final S3Client s3Client;

    private final BrandRepository brandRepository;

    private final ImagesRepository imagesRepository;

    @Value("${aws.s3.region}")
    private String region;

    @Value("${aws.s3.bucket-name}")
    private String bucketName;

    // Creates this S3ServiceImpl with its required collaborators.
    public S3ServiceImpl(S3Client s3Client, BrandRepository brandRepository, ImagesRepository imagesRepository) {
        this.s3Client = s3Client;
        this.brandRepository = brandRepository;
        this.imagesRepository = imagesRepository;
    }

    @Override
    // Uploads supplied content and records the resulting resource.
    public List<String> uploadImage(MultipartFile[] file, int brandId) throws IOException {
        // Return one public object URL for every file accepted by the request.
        List<String> imageUrls = new ArrayList<>();

        for (MultipartFile files : file){
            // Prefixing with time reduces key collisions between uploaded files.
            String fileName = System.currentTimeMillis() + "-" + files.getOriginalFilename();

            // Describe the S3 object using the configured bucket and the MIME type supplied by the upload.
            PutObjectRequest request = PutObjectRequest.builder()
                    .bucket(bucketName)
                    .key(fileName)
                    .contentType(files.getContentType())
                    .build();

            // Transfer the uploaded bytes to S3 before persisting the database reference.
            s3Client.putObject(
                    request,
                    software.amazon.awssdk.core.sync.RequestBody.fromBytes(files.getBytes())
            );
            // Build the URL that consumers will use to render the stored object.
            String imageUrl = "https://" + bucketName + ".s3." + region + ".amazonaws.com/" + fileName;
            Brand brand = brandRepository.findById(brandId).get();

            // Link the image record to the requested brand.
            Images images = new Images();
            images.setBrand(brand);
            images.setUrl(imageUrl);

            // Persist the S3 URL so product reads can include it.
            imagesRepository.save(images);

            // Include this successful upload in the API response.
            imageUrls.add(imageUrl);
        }
        return imageUrls;
    }
}
