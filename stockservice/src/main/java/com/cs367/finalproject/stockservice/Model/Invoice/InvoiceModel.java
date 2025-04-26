package com.cs367.finalproject.stockservice.Model.Invoice;

import java.sql.Time;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.Setter;

@Entity(name = "invoices")
@Getter
@Setter

public class InvoiceModel {
    @Id
    private int invoiceId;
    private int sale_id;
    private Time invoiceDate;
    private String status;
}
