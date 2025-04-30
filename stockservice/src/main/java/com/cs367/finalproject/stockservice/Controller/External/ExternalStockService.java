package com.cs367.finalproject.stockservice.Controller.External;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import com.cs367.finalproject.stockservice.Controller.External.FNServiceRequestModel.FNStockReqPay;
import com.cs367.finalproject.stockservice.Controller.External.FNServiceRequestModel.FNStockViewBudget;
import com.cs367.finalproject.stockservice.Controller.External.STServiceModel.STReqBuy;
import com.cs367.finalproject.stockservice.Model.ItemPurchase.ItemsPurchaseModel;
import com.cs367.finalproject.stockservice.Model.ItemPurchase.ItemsPurchaseRepository;
import com.cs367.finalproject.stockservice.Model.Product.ProductModel;
import com.cs367.finalproject.stockservice.Model.Product.ProductRepository;

import java.util.ArrayList;
import java.util.List;

import org.springframework.http.HttpEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
public class ExternalStockService {
    private final ItemsPurchaseRepository itemsPurchaseRepository;
    private final ProductRepository productRepository;

    public ExternalStockService(ItemsPurchaseRepository itemsPurchaseRepository, ProductRepository productRepository) {
        this.itemsPurchaseRepository = itemsPurchaseRepository;
        this.productRepository = productRepository;
    }

    private static int convertCategoriesToCID(String category) {
        // Implement the logic to convert category to CID
        // For example, you can use a switch statement or a map to map categories to
        // CIDs
        switch (category) {
            case "อุปกรณ์สำนักงาน":
                return 1;
            case "เครื่องเขียน":
                return 2;
            case "อุปกรณ์จัดเก็บ":
                return 3;
            case "อุปกรณ์คอมพิวเตอร์":
                return 4;
            default:
                return 0; // Default CID for unknown categories
        }
    }

    // Using API FN-SV-1
    @PostMapping("/api/v1/stock-sv/ex/order/process-order")
    public String processOrder(@RequestBody STReqBuy itemsRequestModel) {
        // Step 1 Save the order to the database1
        // for (STReqBuy.Item item : itemsRequestModel.getItems()) {
        //     ItemsPurchaseModel entity = new ItemsPurchaseModel();
        //     entity.setName(item.getName());
        //     entity.setQuantity(item.getCurrentStock()); // actually is quantity request to buy
        //     entity.setProductId(item.getProductId());
        //     itemsPurchaseRepository.save(entity);
        // }

        // Step 2 Create index list for categories
        String[] categories = {"", "อุปกรณ์สำนักงาน", "เครื่องเขียน", "อุปกรณ์จัดเก็บ", "อุปกรณ์คอมพิวเตอร์" };

        // Step 2.1 Req budget from FN-SV
        RestTemplate restTemplate = new RestTemplate();
        final String URL = "http://localhost:8082/api/v1/fin-sv/stock/pay";
        List<FNStockReqPay> fnStockReqPayList = new ArrayList<>();
        for (int i = 1; i <= 4; i++) {
            FNStockReqPay fnStockReqPay = new FNStockReqPay();
            // Populate fnStockReqPay fields as needed
            if (!itemsRequestModel.getCategoryTotals().containsKey(categories[i])) {
                fnStockReqPay.setId(i);
                fnStockReqPay.setPayRequest(0);
                continue;
            }
            fnStockReqPay.setId(i);
            fnStockReqPay.setPayRequest(itemsRequestModel.getCategoryTotals().get(categories[i]));
            fnStockReqPayList.add(fnStockReqPay);
        }

        HttpEntity<List<FNStockReqPay>> request = new HttpEntity<>(fnStockReqPayList);

        String response = restTemplate.postForObject(URL, request, String.class);
        if (response == null || !response.equals("success")) {
            return "Failed to process order " + response;
        }
        // // Skeleton to process the budget of order
        return "Order processed successfully";
    }

    // Using API FN-SV-2
    @GetMapping("/api/v1/stock-sv/ex/stock/viewbudget")
    public FNStockViewBudget[] viewBudget() {
        // Step 1 Fetch data from FN-SV
        RestTemplate restTemplate = new RestTemplate();
        final String URL = "http://localhost:8082/api/v1/fin-sv/budget/stock";

        FNStockViewBudget[] response = restTemplate.getForObject(URL, FNStockViewBudget[].class);

        // Step 2 return the data to the client
        return response;
    }

    @GetMapping("/api/v1/stock-sv/ex/products/list")
    public List<ProductModel> getAllProduct() {
        return productRepository.findAll();
    }
}
