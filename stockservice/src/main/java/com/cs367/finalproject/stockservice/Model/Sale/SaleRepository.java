package com.cs367.finalproject.stockservice.Model.Sale;

import org.springframework.data.jpa.repository.JpaRepository;

public interface SaleRepository extends JpaRepository<SaleModel, Integer> {
    // This interface will automatically provide CRUD operations for the SalesModel entity
    // No additional code is needed here unless you want to define custom queries or methods
}
