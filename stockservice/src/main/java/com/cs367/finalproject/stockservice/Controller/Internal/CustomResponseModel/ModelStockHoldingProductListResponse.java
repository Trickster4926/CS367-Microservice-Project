package com.cs367.finalproject.stockservice.Controller.Internal.CustomResponseModel;

import lombok.Data;

@Data
public class ModelStockHoldingProductListResponse {
    private int productId;
    private String name;
    private String quantity;
}