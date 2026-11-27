package com.cart_service.service;

import com.cart_service.dto.AddToCartRequest;
import com.cart_service.entity.Cart;
import com.cart_service.entity.CartItem;
import com.cart_service.repository.CartRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.Optional;
import java.util.UUID;

@Service
/**
 * Application service that coordinates CartService business operations.
 */
public class CartService {
    private CartRepository cartRepository;

    // Creates this CartService with its required collaborators.
    public CartService(CartRepository cartRepository) {
        this.cartRepository = cartRepository;
    }

    // Adds an item to the cart identified by the caller's UUID, creating that cart when necessary.
    public Cart addToCart(String uuid, AddToCartRequest request){
        Cart cart;

        if(uuid==null || uuid.isEmpty()){
            // A first-time visitor gets a new opaque cart identifier.
            uuid = UUID.randomUUID().toString();
            cart = new Cart();
            cart.setUuid(uuid);
        }else{
            // Reuse a persisted cart when the caller sends an existing identifier.
            Optional<Cart> optionalCart = cartRepository.findByUuid(uuid);

            if(optionalCart.isPresent()){
                cart = optionalCart.get();
            }else{
                // Preserve a client-provided UUID even when its cart has not been saved yet.
                Cart newCart = new Cart();
                newCart.setUuid(uuid);
                cart = newCart;
            }
        }

        // Merge with an existing product line so a cart never stores duplicate product entries.
        Optional<CartItem> existingItem = cart.getItems().stream()
                .filter(item -> item.getProductId().equals(request.getProductId()))
                .findFirst();

        if(existingItem.isPresent()){
            // Increment quantity instead of replacing the existing line details.
            CartItem item = existingItem.get();
            item.setQuantity(item.getQuantity()+ request.getQuantity());
        }else{
            // Establish both sides of the new cart-item relationship before saving.
            CartItem newItem = new CartItem();
            newItem.setProductId(request.getProductId());
            newItem.setBrandId(request.getBrandId());
            newItem.setQuantity(request.getQuantity());
            newItem.setPrice(request.getPrice());
            newItem.setCart(cart);

            cart.getItems().add(newItem);
        }
        // Cascading persistence saves the cart and any newly attached item together.
        return cartRepository.save(cart);
    }

}
