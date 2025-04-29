package com.cs367.finalproject.stockservice.Controller.External;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import com.cs367.finalproject.stockservice.Controller.External.FNServiceRequestModel.FNStockReqPay;
import com.cs367.finalproject.stockservice.Controller.External.FNServiceRequestModel.FNStockViewBudget;
import com.cs367.finalproject.stockservice.Model.ItemPurchase.ItemsPurchaseModel;
import com.cs367.finalproject.stockservice.Model.ItemPurchase.ItemsPurchaseRepository;

import org.springframework.http.HttpEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
public class ExternalStockService {
    private final ItemsPurchaseRepository itemsPurchaseRepository;

    public ExternalStockService(ItemsPurchaseRepository itemsPurchaseRepository) {
        this.itemsPurchaseRepository = itemsPurchaseRepository;
    }

    // Using API FN-SV-1
    @PostMapping("/api/v1/stock-sv/order/process-order")
    public String processOrder(@RequestBody ItemsPurchaseModel entity) {
        // Step 1 Save the order to the database1
        itemsPurchaseRepository.save(entity);

        // Step 2 Req budget from FN-SV
        RestTemplate restTemplate = new RestTemplate();
        final String URL = "http://localhost:8081/api/v1/fn-sv/budget/request";
        FNStockReqPay fnStockReqPay = new FNStockReqPay();
        // Populate fnStockReqPay fields as needed from entity or itemsRequestModel

        HttpEntity<FNStockReqPay> request = new HttpEntity<>(fnStockReqPay);

        String response = restTemplate.postForObject(URL, request, String.class);
        if (response != "success") {
            return "Failed to process order " + response;
        }
        // Skeleton to process the budget of order
        return "Order processed successfully";
    }

    // Using API FN-SV-2
    @GetMapping("/api/v1/stock-sv/stock/viewbudget")
    public FNStockViewBudget viewBudget() {
        // Skeleton to process the budget from external order
        // Step 1 Fetch data from FN-SV
        RestTemplate restTemplate = new RestTemplate();
        final String URL = "http://localhost:8081/api/v1/fn-sv/budget/request";

        FNStockViewBudget response = restTemplate.getForObject(URL, FNStockViewBudget.class);

        // Step 2 return the data to the client
        return response;
    }

}
