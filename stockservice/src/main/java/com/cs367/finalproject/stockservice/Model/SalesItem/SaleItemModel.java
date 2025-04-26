package com.cs367.finalproject.stockservice.Model.SalesItem;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.Setter;

@Entity(name = "sales_items")
@Getter
@Setter
public class SaleItemModel {
    @Id
    private int saleItemId;
}
