package com.cs367.finalproject.stockservice.Model.InventoryTransactions;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.Setter;

@Entity(name = "inventory_transactions")
@Getter
@Setter
public class InventoryTransactionsModel {
    @Id
    private int transactionId;
    private int productId;
    private String transactionType;
    private int quantity;
    private String transactionDate;
    private String related_sale_id;
}
