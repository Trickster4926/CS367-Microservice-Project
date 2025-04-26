package com.cs367.finalproject.stockservice.Model.Customer;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.Setter;

@Entity(name = "customers")
@Getter
@Setter
public class CustomerModel {
    @Id
    private String customerId;
    private String name;
    private String email;
    private String phone;
}
