package com.cs367.finalproject.financialservice.Controller.CustomResponseModel;

import lombok.Data;

@Data
public class ModelStockHoldingCostReponse {
    private int productId;
    private String name;
    private double holdingCostPerUnit;
    private String category;
}
