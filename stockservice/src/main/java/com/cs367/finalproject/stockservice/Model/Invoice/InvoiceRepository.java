package com.cs367.finalproject.stockservice.Model.Invoice;

import org.springframework.data.jpa.repository.JpaRepository;

public interface InvoiceRepository extends JpaRepository<InvoiceModel, Integer> {
    // This interface will automatically provide CRUD operations for the InvoicesModel entity
    // No additional code is needed here unless you want to define custom queries or methods
    
}
