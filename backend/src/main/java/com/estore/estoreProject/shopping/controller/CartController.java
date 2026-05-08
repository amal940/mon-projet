package com.estore.estoreProject.shopping.controller;

import com.estore.estoreProject.shopping.dto.AddToCartRequest;
import com.estore.estoreProject.shopping.dto.CartResponse;
import com.estore.estoreProject.shopping.service.CartService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    // GET /api/cart/{userId} - get cart for user (create if none exists)
    @GetMapping("/{userId}")
    public ResponseEntity<CartResponse> getCart(@PathVariable Long userId) {
        CartResponse cart = cartService.getOrCreateCart(userId);
        return ResponseEntity.ok(cart);
    }

    // POST /api/cart/{userId}/add - add product to cart
    @PostMapping("/{userId}/add")
    public ResponseEntity<CartResponse> addToCart(@PathVariable Long userId,
                                                   @RequestBody AddToCartRequest request) {
        CartResponse cart = cartService.addProductToCartByUserId(userId, request.getProductId(), request.getQuantity());
        return ResponseEntity.ok(cart);
    }

    // DELETE /api/cart/item/{cartItemId}
    @DeleteMapping("/item/{cartItemId}")
    public ResponseEntity<Void> removeCartItem(@PathVariable Long cartItemId) {
        cartService.removeCartItem(cartItemId);
        return ResponseEntity.noContent().build();
    }

    // DELETE /api/cart/{userId}/clear
    @DeleteMapping("/{userId}/clear")
    public ResponseEntity<Void> clearCart(@PathVariable Long userId) {
        cartService.clearCartByUserId(userId);
        return ResponseEntity.noContent().build();
    }
}
