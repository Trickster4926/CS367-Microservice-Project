package com.cs367.finalproject.stockservice.Model.Products;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.Setter;

@Entity(name = "products")
@Getter
@Setter
public class ProductsModel {
    @Id
    private int productId;
    private String name;
    private double unitPrice;
    private int currentStock;
    private double holdingCostPerUnit;
}
