package com.cs367.finalproject.financialservice.Controller.CustomResponseModel;

import lombok.Data;

@Data
public class ModelStockHoldingProductListResponse {
    private int productId;
    private String name;
    private String quantity;
}