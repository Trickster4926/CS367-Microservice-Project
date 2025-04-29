package com.cs367.finalproject.stockservice.Controller.External.FNServiceRequestModel;

import lombok.Data;

@Data
public class FNStockViewBudget {
    private String departmentId;
    private String partId;
    private double maximumPerPaid;
    private double allRemainingBalancing;
}