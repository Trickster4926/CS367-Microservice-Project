package com.cs367.finalproject.stockservice.Model.ItemPurchase;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Data;

@Data
@Entity(name = "items_purchase")
public class ItemsPurchaseModel {
    @Id
    private int id;
    private String name;
    private int quantity;
    private int productId;
}
