package com.cs367.finalproject.stockservice.Controller.External.FNServiceRequestModel;

import lombok.Data;

@Data
public class FNStockViewBudget {
    private int departmentId;
    private int partId;
    private double maximumPerPaid;
    private double allRemainingBalance;
    private String partName;
}