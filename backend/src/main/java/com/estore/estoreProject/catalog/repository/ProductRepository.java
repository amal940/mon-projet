package com.estore.estoreProject.catalog.repository;

import com.estore.estoreProject.catalog.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {

    // ✅ AJOUT : recherche par mot-clé dans le nom ou la description (insensible à la casse)
    List<Product> findByNameContainingIgnoreCaseOrDescriptionContainingIgnoreCase(String name, String description);

    // ✅ AJOUT : filtrage par catégorie
    List<Product> findByCategoryId(Long categoryId);

    // ✅ AJOUT : recherche par mot-clé ET filtrage par catégorie combinés
    List<Product> findByNameContainingIgnoreCaseAndCategoryId(String name, Long categoryId);
}
