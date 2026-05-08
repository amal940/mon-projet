package com.estore.estoreProject.wishlist.service;

import com.estore.estoreProject.catalog.entity.Product;
import com.estore.estoreProject.catalog.repository.ProductRepository;
import com.estore.estoreProject.customer.entity.User;
import com.estore.estoreProject.customer.repository.UserRepository;
import com.estore.estoreProject.exception.BadRequestException;
import com.estore.estoreProject.exception.ResourceNotFoundException;
import com.estore.estoreProject.wishlist.dto.WishlistItemResponse;
import com.estore.estoreProject.wishlist.entity.WishlistItem;
import com.estore.estoreProject.wishlist.repository.WishlistItemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class WishlistService {

    private final WishlistItemRepository wishlistItemRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    public WishlistService(WishlistItemRepository wishlistItemRepository,
                           UserRepository userRepository,
                           ProductRepository productRepository) {
        this.wishlistItemRepository = wishlistItemRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    /** Récupère tous les favoris d'un utilisateur */
    public List<WishlistItemResponse> getWishlist(Long userId) {
        return wishlistItemRepository.findByUserId(userId)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /** Ajoute un produit aux favoris */
    @Transactional
    public WishlistItemResponse addToWishlist(Long userId, Long productId) {
        if (wishlistItemRepository.existsByUserIdAndProductId(userId, productId)) {
            throw new BadRequestException("Ce produit est déjà dans vos favoris");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Utilisateur introuvable"));

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Produit introuvable"));

        WishlistItem item = new WishlistItem(user, product);
        item = wishlistItemRepository.save(item);
        return toResponse(item);
    }

    /** Supprime un produit des favoris */
    @Transactional
    public void removeFromWishlist(Long userId, Long productId) {
        if (!wishlistItemRepository.existsByUserIdAndProductId(userId, productId)) {
            throw new ResourceNotFoundException("Ce produit n'est pas dans vos favoris");
        }
        wishlistItemRepository.deleteByUserIdAndProductId(userId, productId);
    }

    /** Vérifie si un produit est dans les favoris */
    public boolean isInWishlist(Long userId, Long productId) {
        return wishlistItemRepository.existsByUserIdAndProductId(userId, productId);
    }

    /** Vide tous les favoris d'un utilisateur */
    @Transactional
    public void clearWishlist(Long userId) {
        List<WishlistItem> items = wishlistItemRepository.findByUserId(userId);
        wishlistItemRepository.deleteAll(items);
    }

    private WishlistItemResponse toResponse(WishlistItem item) {
        Product p = item.getProduct();
        String categoryName = (p.getCategory() != null) ? p.getCategory().getName() : null;
        return new WishlistItemResponse(
                item.getId(),
                p.getId(),
                p.getName(),
                p.getPrice(),
                p.getImageUrl(),
                categoryName,
                item.getAddedAt()
        );
    }
}
