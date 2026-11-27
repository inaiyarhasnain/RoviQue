package com.product_service.mapper;

import com.product_service.dto.ProductDto;
import com.product_service.entity.Product;
import org.modelmapper.ModelMapper;

/**
 * Mapper utility that converts data for ProductMapper.
 */
public class ProductMapper {
    private static final ModelMapper mapper = new ModelMapper();

    // Converts the source object into its corresponding representation.
    public static ProductDto convertProductToDto(Product product){
        return mapper.map(product, ProductDto.class);
    }
}
