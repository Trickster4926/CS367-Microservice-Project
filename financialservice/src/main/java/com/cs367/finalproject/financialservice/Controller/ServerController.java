package com.cs367.finalproject.financialservice.Controller;


import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;


import com.cs367.finalproject.financialservice.Model.DepartmentFinance.DepartmentFinanceID;
import com.cs367.finalproject.financialservice.Model.DepartmentFinance.DepartmentFinanceModel;
import com.cs367.finalproject.financialservice.Model.DepartmentFinance.DepartmentFinanceRepository;
import com.cs367.finalproject.financialservice.Model.Finance.FinanceModel;
import com.cs367.finalproject.financialservice.Model.Finance.FinanceRepository;
import com.cs367.finalproject.financialservice.Model.FinanceRequest.FinanceRequestModel;
import com.cs367.finalproject.financialservice.Model.FinanceRequest.FinanceRequestRepository;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Optional;

@RestController
public class ServerController {
    private final FinanceRepository repository;
    private final DepartmentFinanceRepository departmentRepository;
    private final FinanceRequestRepository requestRepository;

    ServerController(FinanceRepository repository, DepartmentFinanceRepository departmentFinanceRepository, FinanceRequestRepository requestRepository) {
        this.repository = repository;
        this.departmentRepository = departmentFinanceRepository;
        this.requestRepository = requestRepository;
    }

    // @DeleteMapping("/internal/log/clear")
    // public void deleteAll(){
    //     requestRepository.deleteAll();
    // }

    @GetMapping("/api/v1/fin-sv/list")
    public List<FinanceModel> findAll() {
        return repository.findAll();
    }

    @GetMapping("/api/v1/fin-sv/budget/stock") 
    public ResponseEntity<?> findStock() {
        List<DepartmentFinanceModel> list = departmentRepository.findByIdDepartmentId(1);
        if (list.isEmpty()) {
            return ResponseEntity.status(404).body("Not found stock Department");
        }
        return ResponseEntity.ok(list);
    }

    public static class payParam {
        private Integer id;
        private Double payRequest;

        payParam(Integer id, Double payRequest) {
            this.id = id;
            this.payRequest = payRequest;
        }

        public Integer getId() {
            return this.id;
        }

        public Double getPayRequest() {
            return this.payRequest;
        }

        public void setId(Integer id) {
            this.id = id;
        }

        public void setPayRequest(Double payRequest) {
            this.payRequest = payRequest;
        }

        public String toString() {
            return "Id" + this.id + " Req" + this.payRequest;
        }
    }

    @PostMapping("/api/v1/fin-sv/stock/pay")
    public ResponseEntity<String> recievePay(@RequestBody List<payParam> param) {
        List<DepartmentFinanceModel> stockList = departmentRepository.findByIdDepartmentId(1);
        ArrayList<Integer> saveID = new ArrayList<>();
        ArrayList<Double> savePayment = new ArrayList<>();
        for (payParam item : param) {
            boolean found = false;
            for (DepartmentFinanceModel stockItem : stockList) {
                if (stockItem.getId().getPartId() == item.getId()) {
                    Double payRequest = item.getPayRequest();
                    Double stockMaxPaid = stockItem.getMaximumPerPaid();
                    Double stockRemain = stockItem.getAllRemainingBalance();
                    if (payRequest <= 0) {
                        return ResponseEntity.badRequest().body( "negative payment request value for id: " + item.getId());
                    }
                    if (payRequest > stockMaxPaid || payRequest > stockRemain) {
                        return ResponseEntity.badRequest().body( "Over-priced Payment request for id: " + item.getId());
                    
                    } else {
                        saveID.add(item.getId());
                        savePayment.add(payRequest);
                        found = true;
                        break;
                    }
                }

            }
            if (!found) {
                return ResponseEntity.status(404).body(String.format("Not found id : %s", item.getId()));
            }
        }
        
        for (int i = 0; i < saveID.size(); i++) {
            Optional<DepartmentFinanceModel> updateItem = departmentRepository
                    .findById(new DepartmentFinanceID((Integer) 1, saveID.get(i)));
            if (updateItem.isEmpty()) {
                return ResponseEntity.status(404).body( "Error by not found item(ID: " + saveID.get(i) + ") in stock department (ID :1)");
                    
            } else {
                //If code go here there should have no error
                DepartmentFinanceModel updatedItemGet = updateItem.get();
                updatedItemGet.setAllRemainingBalance(updatedItemGet.getAllRemainingBalance() - savePayment.get(i));
                FinanceRequestModel log = new FinanceRequestModel();
                log.setTimeRequest(new Date());
                log.setDepartmentId(1);
                log.setTotalRequest(savePayment.get(i));
                log.setPartId(saveID.get(i));
                departmentRepository.save(updatedItemGet);
                requestRepository.save(log);
            }

        }
        return ResponseEntity.ok().body("Update data success");
    }
}
