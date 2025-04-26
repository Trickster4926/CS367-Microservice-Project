package com.cs367.finalproject.stockservice.Model.InventoryTransactions;

import org.springframework.data.jpa.repository.JpaRepository;

public interface InventoryRepository extends JpaRepository<InventoryTransactionsModel, Integer> {
    // This interface will automatically provide CRUD operations for the InventoryModel entity
    // No additional code is needed here unless you want to define custom queries or methods
    
}
