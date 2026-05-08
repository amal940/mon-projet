package com.estore.estoreProject.wishlist.controller;

import com.estore.estoreProject.wishlist.dto.WishlistItemResponse;
import com.estore.estoreProject.wishlist.service.WishlistService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    private final WishlistService wishlistService;

    public WishlistController(WishlistService wishlistService) {
        this.wishlistService = wishlistService;
    }

    // GET /api/wishlist/{userId} — liste des favoris de l'utilisateur
    @GetMapping("/{userId}")
    public ResponseEntity<List<WishlistItemResponse>> getWishlist(@PathVariable Long userId) {
        return ResponseEntity.ok(wishlistService.getWishlist(userId));
    }

    // POST /api/wishlist/{userId}/add?productId=X — ajouter aux favoris
    @PostMapping("/{userId}/add")
    public ResponseEntity<WishlistItemResponse> addToWishlist(
            @PathVariable Long userId,
            @RequestParam Long productId) {
        return ResponseEntity.ok(wishlistService.addToWishlist(userId, productId));
    }

    // DELETE /api/wishlist/{userId}/remove?productId=X — retirer des favoris
    @DeleteMapping("/{userId}/remove")
    public ResponseEntity<Void> removeFromWishlist(
            @PathVariable Long userId,
            @RequestParam Long productId) {
        wishlistService.removeFromWishlist(userId, productId);
        return ResponseEntity.noContent().build();
    }

    // GET /api/wishlist/{userId}/check?productId=X — vérifier si produit est dans les favoris
    @GetMapping("/{userId}/check")
    public ResponseEntity<Map<String, Boolean>> checkWishlist(
            @PathVariable Long userId,
            @RequestParam Long productId) {
        boolean inWishlist = wishlistService.isInWishlist(userId, productId);
        return ResponseEntity.ok(Map.of("inWishlist", inWishlist));
    }

    // DELETE /api/wishlist/{userId}/clear — vider tous les favoris
    @DeleteMapping("/{userId}/clear")
    public ResponseEntity<Void> clearWishlist(@PathVariable Long userId) {
        wishlistService.clearWishlist(userId);
        return ResponseEntity.noContent().build();
    }
}
