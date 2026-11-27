package com.product_service.feign;

import com.product_service.dto.UserDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestParam;


@FeignClient(name = "AUTHSERVICEAPP")
/**
 * Declarative HTTP client contract used to communicate with the AuthServiceFeignClient dependency.
 */
public interface AuthServiceFeignClient {

    @GetMapping("/api/v1/auth/get-user")
    UserDto getUser(@RequestParam("username") String username, @RequestHeader("Authorization") String token);
}
