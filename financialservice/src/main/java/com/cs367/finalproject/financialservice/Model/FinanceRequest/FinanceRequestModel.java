package com.cs367.finalproject.financialservice.Model.FinanceRequest;

import java.util.Date;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import lombok.Data;

@Data
@Entity(name = "Financerequest")
public class FinanceRequestModel {
    private @Id @GeneratedValue(strategy = GenerationType.IDENTITY) Integer requestId;
    private Integer departmentId;

    @Temporal(TemporalType.TIMESTAMP)
    private Date timeRequest;

    private Double totalRequest;
    private Integer partId;
    
    public FinanceRequestModel(){}

    

}
