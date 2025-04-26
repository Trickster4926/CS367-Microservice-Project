package com.cs367.finalproject.stockservice.Model.Product;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<ProductModel, Integer> {
    // This interface will automatically provide CRUD operations for the ProductsModel entity
    // No additional code is needed here unless you want to define custom queries or methods
}