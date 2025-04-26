package com.cs367.finalproject.stockservice.Model.SalesItem;

import org.springframework.data.jpa.repository.JpaRepository;

public interface SaleItemRepository extends JpaRepository<SaleItemModel, Integer> {
    // This interface will automatically provide CRUD operations for the SaleItemsModel entity
    // No additional code is needed here unless you want to define custom queries or methods
    
}
