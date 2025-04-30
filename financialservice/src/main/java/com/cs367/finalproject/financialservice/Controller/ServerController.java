package com.cs367.finalproject.financialservice.Controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.cs367.finalproject.financialservice.Model.DepartmentFinance.DepartmentFinanceID;
import com.cs367.finalproject.financialservice.Model.DepartmentFinance.DepartmentFinanceModel;
import com.cs367.finalproject.financialservice.Model.DepartmentFinance.DepartmentFinanceRepository;
import com.cs367.finalproject.financialservice.Model.Finance.FinanceModel;
import com.cs367.finalproject.financialservice.Model.Finance.FinanceRepository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@RestController
public class ServerController {
    private final FinanceRepository repository;
    private final DepartmentFinanceRepository departmentRepository;

    ServerController(FinanceRepository repository, DepartmentFinanceRepository departmentFinanceRepository) {
        this.repository = repository;
        this.departmentRepository = departmentFinanceRepository;
    }

    @GetMapping("/api/v1/fin-sv/list")
    public List<FinanceModel> findAll() {
        return repository.findAll();
    }

<<<<<<< HEAD
    @GetMapping("/api/v1/fin-sv/budget/stock")
    public List<DepartmentFinanceModel> findStock() {
=======
    @GetMapping("/api/v1/fin-sv/budget/stock") 
    public ResponseEntity<?> findStock() {
>>>>>>> 6852ff29444244e95ccbf82b9d4f7cf76074e6a5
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
<<<<<<< HEAD
                throw new ResponseStatusException(HttpStatus.NOT_FOUND,
                        String.format("Not found id: %d", item.getId()));
=======
                return ResponseEntity.status(404).body(String.format("Not found id : %s", item.getId()));
>>>>>>> 6852ff29444244e95ccbf82b9d4f7cf76074e6a5
            }
        }
        for (int i = 0; i < saveID.size(); i++) {
            Optional<DepartmentFinanceModel> updateItem = departmentRepository
                    .findById(new DepartmentFinanceID((Integer) 1, saveID.get(i)));
            if (updateItem.isEmpty()) {
                return ResponseEntity.status(404).body( "Error by not found item(ID: " + saveID.get(i) + ") in stock department (ID :1)");
                    
            } else {
                DepartmentFinanceModel updatedItemGet = updateItem.get();
                updatedItemGet.setAllRemainingBalance(updatedItemGet.getAllRemainingBalance() - savePayment.get(i));
                departmentRepository.save(updatedItemGet);
            }

        }
        return ResponseEntity.ok().body("Update data success");
    }
}
