package com.estore.estoreProject.catalog.repository;

import com.estore.estoreProject.catalog.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category, Long> {
}