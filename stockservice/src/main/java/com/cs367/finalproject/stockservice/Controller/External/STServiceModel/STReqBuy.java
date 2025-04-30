package com.cs367.finalproject.stockservice.Controller.External.STServiceModel;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Data
public class STReqBuy {
    private String department;
    private String requestedBy;
    private String reason;
    private String urgency;
    private List<Item> items;
    private double totalAmount;
    private Map<String, Double> categoryTotals;
    private LocalDateTime date;
    
    @Data
    public static class Item {
        private int productId;
        private String name;
        private int currentStock;
        private double holdingCostPerUnit;
        private String category;
        private String unit;
        private String description;
        private String supplier;
        private String sku;
    }
}