package com.estore.estoreProject.catalog.service;

import com.estore.estoreProject.catalog.dto.ProductResponse;
import com.estore.estoreProject.catalog.entity.Product;
import com.estore.estoreProject.catalog.repository.ProductRepository;
import com.estore.estoreProject.inventory.entity.Inventory;
import com.estore.estoreProject.inventory.repository.InventoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final InventoryRepository inventoryRepository;

    public ProductService(ProductRepository productRepository, InventoryRepository inventoryRepository) {
        this.productRepository = productRepository;
        this.inventoryRepository = inventoryRepository;
    }

    public Product saveProduct(Product product) {
        return productRepository.save(product);
    }

    public Optional<ProductResponse> getProductById(Long id) {
        return productRepository.findById(id).map(this::toResponse);
    }

    public List<ProductResponse> getProducts(String keyword, Long categoryId) {
        List<Product> products;
        if (keyword != null && !keyword.isEmpty() && categoryId != null) {
            products = productRepository.findByNameContainingIgnoreCaseAndCategoryId(keyword, categoryId);
        } else if (keyword != null && !keyword.isEmpty()) {
            products = productRepository.findByNameContainingIgnoreCaseOrDescriptionContainingIgnoreCase(keyword, keyword);
        } else if (categoryId != null) {
            products = productRepository.findByCategoryId(categoryId);
        } else {
            products = productRepository.findAll();
        }
        return products.stream().map(this::toResponse).collect(Collectors.toList());
    }

    private ProductResponse toResponse(Product p) {
        Integer stock = inventoryRepository.findByProductId(p.getId())
                .map(Inventory::getQuantity).orElse(0);
        ProductResponse.CategoryDTO catDTO = null;
        if (p.getCategory() != null) {
            catDTO = new ProductResponse.CategoryDTO(p.getCategory().getId(), p.getCategory().getName());
        }
        return new ProductResponse(p.getId(), p.getName(), p.getDescription(),
                p.getPrice(), p.getImageUrl(), stock, catDTO);
    }
}
