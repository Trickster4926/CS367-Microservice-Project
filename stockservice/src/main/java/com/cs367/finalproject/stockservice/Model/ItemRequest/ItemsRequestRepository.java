package com.cs367.finalproject.stockservice.Model.ItemRequest;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ItemsRequestRepository extends JpaRepository<ItemsRequestModel, Integer> {
    // Custom query methods can be defined here if needed
    // For example, you can add methods to find items by specific criteria
    // or to perform complex queries using JPQL or native SQL.
    
}
