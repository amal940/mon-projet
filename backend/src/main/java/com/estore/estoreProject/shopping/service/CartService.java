package com.estore.estoreProject.shopping.service;

import com.estore.estoreProject.catalog.entity.Product;
import com.estore.estoreProject.catalog.repository.ProductRepository;
import com.estore.estoreProject.customer.entity.User;
import com.estore.estoreProject.customer.repository.UserRepository;
import com.estore.estoreProject.exception.ResourceNotFoundException;
import com.estore.estoreProject.exception.StockInsufficientException;
import com.estore.estoreProject.inventory.entity.Inventory;
import com.estore.estoreProject.inventory.repository.InventoryRepository;
import com.estore.estoreProject.shopping.dto.CartItemResponse;
import com.estore.estoreProject.shopping.dto.CartResponse;
import com.estore.estoreProject.shopping.entity.Cart;
import com.estore.estoreProject.shopping.entity.CartItem;
import com.estore.estoreProject.shopping.repository.CartItemRepository;
import com.estore.estoreProject.shopping.repository.CartRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final InventoryRepository inventoryRepository;

    public CartService(CartRepository cartRepository, CartItemRepository cartItemRepository,
                       UserRepository userRepository, ProductRepository productRepository,
                       InventoryRepository inventoryRepository) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
        this.inventoryRepository = inventoryRepository;
    }

    // Get existing cart or create one for user
    @Transactional
    public CartResponse getOrCreateCart(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Utilisateur introuvable"));

        Cart cart = cartRepository.findTopByUserIdOrderByCreatedAtDesc(userId)
                .orElseGet(() -> {
                    Cart c = new Cart();
                    c.setCreatedAt(LocalDateTime.now());
                    c.setUser(user);
                    return cartRepository.save(c);
                });

        return toCartResponse(cart);
    }

    @Transactional
    public CartResponse addProductToCartByUserId(Long userId, Long productId, Integer quantity) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Utilisateur introuvable"));

        Cart cart = cartRepository.findTopByUserIdOrderByCreatedAtDesc(userId)
                .orElseGet(() -> {
                    Cart c = new Cart();
                    c.setCreatedAt(LocalDateTime.now());
                    c.setUser(user);
                    return cartRepository.save(c);
                });

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Produit introuvable"));

        Inventory inventory = inventoryRepository.findByProductId(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Stock introuvable"));

        Optional<CartItem> existingItem = cartItemRepository.findByCartIdAndProductId(cart.getId(), productId);

        if (existingItem.isPresent()) {
            CartItem item = existingItem.get();
            int newQty = item.getQuantity() + quantity;
            if (inventory.getQuantity() < newQty) {
                throw new StockInsufficientException("Stock insuffisant. Disponible : " + inventory.getQuantity());
            }
            item.setQuantity(newQty);
            cartItemRepository.save(item);
        } else {
            if (inventory.getQuantity() < quantity) {
                throw new StockInsufficientException("Stock insuffisant. Disponible : " + inventory.getQuantity());
            }
            CartItem item = new CartItem();
            item.setCart(cart);
            item.setProduct(product);
            item.setQuantity(quantity);
            item.setUnitPrice(product.getPrice());
            cartItemRepository.save(item);
        }

        return toCartResponse(cartRepository.findById(cart.getId()).orElse(cart));
    }

    @Transactional
    public void removeCartItem(Long cartItemId) {
        if (!cartItemRepository.existsById(cartItemId)) {
            throw new ResourceNotFoundException("Ligne du panier introuvable");
        }
        cartItemRepository.deleteById(cartItemId);
    }

    @Transactional
    public void clearCartByUserId(Long userId) {
        cartRepository.findTopByUserIdOrderByCreatedAtDesc(userId)
                .ifPresent(cart -> {
                    List<CartItem> items = cartItemRepository.findByCartId(cart.getId());
                    cartItemRepository.deleteAll(items);
                });
    }

    public CartResponse toCartResponse(Cart cart) {
        List<CartItem> items = cartItemRepository.findByCartId(cart.getId());
        List<CartItemResponse> itemResponses = items.stream().map(i ->
            new CartItemResponse(
                i.getId(),
                i.getProduct().getId(),
                i.getProduct().getName(),
                i.getQuantity(),
                i.getUnitPrice()
            )
        ).collect(Collectors.toList());

        double total = items.stream().mapToDouble(i -> i.getUnitPrice() * i.getQuantity()).sum();

        CartResponse resp = new CartResponse();
        resp.setId(cart.getId());
        resp.setUserId(cart.getUser().getId());
        resp.setItems(itemResponses);
        resp.setTotal(total);
        return resp;
    }

    // Keep legacy methods for OrderService
    public Optional<Cart> getLatestCartByUserId(Long userId) {
        return cartRepository.findTopByUserIdOrderByCreatedAtDesc(userId);
    }

    public List<CartItem> getCartItems(Long cartId) {
        return cartItemRepository.findByCartId(cartId);
    }
}
