package com.cs367.finalproject.stockservice.Model.Sale;

import java.sql.Time;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.Setter;

@Entity (name = "sales")
@Getter
@Setter
public class SaleModel {
    @Id
    private int salesId;
    private Time sale_date;
    private int customerId;
    private int totalAmount;
}
