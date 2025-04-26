package com.cs367.finalproject.stockservice.Controller.Internal;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cs367.finalproject.stockservice.Model.Product.ProductModel;
import com.cs367.finalproject.stockservice.Model.Product.ProductRepository;
import lombok.Data;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.http.ResponseEntity;

@RestController
public class StockService {
    private final ProductRepository productRepository;

    public StockService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }
    // 1. API สำหรับตรวจสอบราคาต้นทุนวัสดุ
    @Data
    public static class StockHoldingCostResponse {
        private int productId;
        private String name;
        private double holdingCostPerUnit;
        private String category;
    }

    @GetMapping("/api/v1/stock-sv/cost")
    public List<StockHoldingCostResponse> getStockHoldingCost() {
        // TODO: Implement logic to get product information
        return productRepository.findAll()
                .stream()
                .map(product -> {
                    StockHoldingCostResponse model = new StockHoldingCostResponse();
                    model.setProductId(product.getProductId());
                    model.setName(product.getName());
                    model.setHoldingCostPerUnit(product.getHoldingCostPerUnit());
                    model.setCategory(product.getCategory());
                    return model;
                })
                .toList();
    }

    
    // 2. API สำหรับเบิกพัสดุจากคลังสินค้า
    @Data
    public static class RequestStockItems {
       private int productid;
       private int quantity;
    }

    @PostMapping("/api/v1/stock-sv/stock/req-item")
    public ResponseEntity<String> requestStockItems(@RequestBody RequestStockItems request) {
        ProductModel product = productRepository.findById(request.getProductid()).orElse(null);
        
        if (product == null) {
            return ResponseEntity.status(404).body("Product not found");
        }

        if (product.getCurrentStock() < request.getQuantity()) {
            return ResponseEntity.badRequest().body("Not enough stock available");
        }

        product.setCurrentStock(product.getCurrentStock() - request.getQuantity());
        productRepository.save(product);

        String response = String.format(
            "Product: %s, Current Stock: %d, Quantity Deducted: %d",
            product.getName(),
            product.getCurrentStock(),
            request.getQuantity()
        );
        return ResponseEntity.ok("Success Request Item : " + response);
    }

}
