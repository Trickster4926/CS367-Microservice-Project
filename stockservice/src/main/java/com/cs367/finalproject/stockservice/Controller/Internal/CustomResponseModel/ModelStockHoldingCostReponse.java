package com.cs367.finalproject.stockservice.Controller.Internal.CustomResponseModel;

import lombok.Data;

@Data
public class ModelStockHoldingCostReponse {
    private int productId;
    private String name;
    private double holdingCostPerUnit;
    private String category;
}
