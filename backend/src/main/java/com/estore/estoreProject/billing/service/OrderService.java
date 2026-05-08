package com.estore.estoreProject.billing.service;

import com.estore.estoreProject.billing.dto.OrderItemResponse;
import com.estore.estoreProject.billing.dto.OrderResponse;
import com.estore.estoreProject.billing.entity.Order;
import com.estore.estoreProject.billing.entity.OrderItem;
import com.estore.estoreProject.billing.repository.OrderItemRepository;
import com.estore.estoreProject.billing.repository.OrderRepository;
import com.estore.estoreProject.exception.EmptyCartException;
import com.estore.estoreProject.exception.ResourceNotFoundException;
import com.estore.estoreProject.exception.StockInsufficientException;
import com.estore.estoreProject.inventory.entity.Inventory;
import com.estore.estoreProject.inventory.repository.InventoryRepository;
import com.estore.estoreProject.shopping.entity.Cart;
import com.estore.estoreProject.shopping.entity.CartItem;
import com.estore.estoreProject.shopping.repository.CartItemRepository;
import com.estore.estoreProject.shopping.repository.CartRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final InventoryRepository inventoryRepository;

    public OrderService(OrderRepository orderRepository, OrderItemRepository orderItemRepository,
                        CartRepository cartRepository, CartItemRepository cartItemRepository,
                        InventoryRepository inventoryRepository) {
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.inventoryRepository = inventoryRepository;
    }

    @Transactional
    public OrderResponse checkoutByUserId(Long userId) {
        Cart cart = cartRepository.findTopByUserIdOrderByCreatedAtDesc(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Aucun panier trouvé"));

        List<CartItem> cartItems = cartItemRepository.findByCartId(cart.getId());

        if (cartItems.isEmpty()) {
            throw new EmptyCartException("Le panier est vide");
        }

        // Verify stock
        for (CartItem item : cartItems) {
            Inventory inv = inventoryRepository.findByProductId(item.getProduct().getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Stock introuvable pour : " + item.getProduct().getName()));
            if (inv.getQuantity() < item.getQuantity()) {
                throw new StockInsufficientException("Stock insuffisant pour : " + item.getProduct().getName()
                        + ". Disponible : " + inv.getQuantity() + ", demandé : " + item.getQuantity());
            }
        }

        double total = cartItems.stream().mapToDouble(i -> i.getUnitPrice() * i.getQuantity()).sum();

        Order order = new Order();
        order.setOrderDate(LocalDateTime.now());
        order.setTotalAmount(total);
        order.setStatus("CONFIRMED");
        order.setUser(cart.getUser());
        Order savedOrder = orderRepository.save(order);

        for (CartItem item : cartItems) {
            OrderItem oi = new OrderItem();
            oi.setOrder(savedOrder);
            oi.setProduct(item.getProduct());
            oi.setQuantity(item.getQuantity());
            oi.setUnitPrice(item.getUnitPrice());
            orderItemRepository.save(oi);

            // Decrement stock
            Inventory inv = inventoryRepository.findByProductId(item.getProduct().getId()).get();
            inv.setQuantity(inv.getQuantity() - item.getQuantity());
            inventoryRepository.save(inv);
        }

        // Clear cart
        cartItemRepository.deleteAll(cartItems);

        return toOrderResponse(savedOrder);
    }

    public List<OrderResponse> getOrdersByUserId(Long userId) {
        return orderRepository.findByUserId(userId).stream()
                .map(this::toOrderResponse)
                .collect(Collectors.toList());
    }

    public OrderResponse getOrderById(Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Commande introuvable"));
        return toOrderResponse(order);
    }

    private OrderResponse toOrderResponse(Order order) {
        List<OrderItem> items = orderItemRepository.findByOrderId(order.getId());
        List<OrderItemResponse> itemResponses = items.stream().map(i ->
            new OrderItemResponse(i.getProduct().getId(), i.getProduct().getName(),
                    i.getQuantity(), i.getUnitPrice())
        ).collect(Collectors.toList());

        OrderResponse resp = new OrderResponse();
        resp.setId(order.getId());
        resp.setOrderDate(order.getOrderDate());
        resp.setTotalAmount(order.getTotalAmount());
        resp.setStatus(order.getStatus());
        resp.setItems(itemResponses);
        return resp;
    }
}
