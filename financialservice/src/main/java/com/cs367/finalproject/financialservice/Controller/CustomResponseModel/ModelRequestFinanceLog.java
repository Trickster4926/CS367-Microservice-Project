package com.cs367.finalproject.financialservice.Controller.CustomResponseModel;

import com.cs367.finalproject.financialservice.Model.Finance.FinanceModel;
import com.cs367.finalproject.financialservice.Model.FinanceRequest.FinanceRequestModel;
import com.fasterxml.jackson.annotation.JsonUnwrapped;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;


@Data
@Getter
@Setter
public class ModelRequestFinanceLog {

    private String departmentName;
    @JsonUnwrapped
    private FinanceRequestModel log;
    public ModelRequestFinanceLog(String departmentName, FinanceRequestModel log) {
        this.departmentName = departmentName;
        this.log = log;
    }
    
    
}
