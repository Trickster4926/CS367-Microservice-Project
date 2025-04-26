package com.cs367.finalproject.financialservice.Controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cs367.finalproject.financialservice.Model.Finance.FinanceModel;
import com.cs367.finalproject.financialservice.Model.Finance.FinanceRepository;

import java.util.List;

@RestController
public class FinanceController {
    private final FinanceRepository repository;
    FinanceController(FinanceRepository repository){
        this.repository = repository;
    }

    @GetMapping("/api/v1/fin-sv/budget/stock")
    public List<FinanceModel> findAll() {
        return repository.findAll();
    }
}
