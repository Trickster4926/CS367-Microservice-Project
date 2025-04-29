package com.cs367.finalproject.stockservice.Controller.Internal;

import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cs367.finalproject.stockservice.Controller.Internal.CustomResponseModel.ModelRequestStockItems;
import com.cs367.finalproject.stockservice.Controller.Internal.CustomResponseModel.ModelStockHoldingCostReponse;
import com.cs367.finalproject.stockservice.Controller.Internal.CustomResponseModel.ModelStockHoldingProductListResponse;
import com.cs367.finalproject.stockservice.Model.ItemRequest.ItemsRequestModel;
import com.cs367.finalproject.stockservice.Model.ItemRequest.ItemsRequestRepository;
import com.cs367.finalproject.stockservice.Model.Product.ProductModel;
import com.cs367.finalproject.stockservice.Model.Product.ProductRepository;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestParam;

@RestController
public class InternalStockService {
    private final ProductRepository productRepository;
    private final ItemsRequestRepository itemsRequestRepository;

    public InternalStockService(ProductRepository productRepository, ItemsRequestRepository itemsRequestRepository) {
        this.productRepository = productRepository;
        this.itemsRequestRepository = itemsRequestRepository;
    }

    // 1. API สำหรับตรวจสอบราคาต้นทุนวัสดุ
    @GetMapping("/api/v1/stock-sv/cost")
    public List<ModelStockHoldingCostReponse> getStockHoldingCost() {
        return productRepository.findAll()
                .stream()
                .map(product -> {
                    ModelStockHoldingCostReponse model = new ModelStockHoldingCostReponse();
                    model.setProductId(product.getProductId());
                    model.setName(product.getName());
                    model.setHoldingCostPerUnit(product.getHoldingCostPerUnit());
                    model.setCategory(product.getCategory());
                    return model;
                })
                .toList();
    }

    // 2. API สำหรับเบิกพัสดุจากคลังสินค้า
    @PostMapping("/api/v1/stock-sv/stock/req-item")
    public ResponseEntity<String> requestStockItems(@RequestBody ModelRequestStockItems request) {
        ProductModel product = productRepository.findById(request.getProductid()).orElse(null);

        if (product == null) {
            return ResponseEntity.status(404).body("Product not found");
        }

        if (product.getCurrentStock() < request.getQuantity()) {
            return ResponseEntity.badRequest().body("Not enough stock available");
        }

        product.setCurrentStock(product.getCurrentStock() - request.getQuantity());
        productRepository.save(product);

        ItemsRequestModel itemsRequestModel = new ItemsRequestModel();
        itemsRequestModel.setQuantity(request.getQuantity());
        itemsRequestModel.setProductId(request.getProductid());
        itemsRequestModel.setDepartment("Financial");
        itemsRequestModel.setNote("Request for item");
        itemsRequestModel.setDateandtime(new java.sql.Timestamp(System.currentTimeMillis()));
        itemsRequestRepository.save(itemsRequestModel);

        String response = String.format(
                "Product: %s, Current Stock: %d, Quantity Deducted: %d",
                product.getName(),
                product.getCurrentStock(),
                request.getQuantity());
        return ResponseEntity.ok("Success Request Item : " + response);
    }

    // 3.
    @GetMapping("/api/v1/stock-sv/stock/product/list")
    public List<ModelStockHoldingProductListResponse> listProducts() {
        List<ProductModel> products = productRepository.findAll();
        List<ModelStockHoldingProductListResponse> responseList = new ArrayList<>();
        for (ProductModel product : products) {
            ModelStockHoldingProductListResponse responseItem = new ModelStockHoldingProductListResponse();
            responseItem.setName(product.getName());
            responseItem.setProductId(product.getProductId());
            responseItem.setQuantity(String.valueOf(product.getCurrentStock()));
            responseList.add(responseItem);
        }
        return responseList;

    }

}
