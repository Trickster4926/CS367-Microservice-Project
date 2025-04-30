package com.cs367.finalproject.financialservice.Controller.CustomResponseModel;

import com.cs367.finalproject.financialservice.Model.FinanceRequest.FinanceRequestModel;
import com.fasterxml.jackson.annotation.JsonUnwrapped;

import lombok.Data;



@Data

public class ModelRequestFinanceLog {

    private String departmentName;
    private String partName;
    @JsonUnwrapped
    private FinanceRequestModel log;
    public ModelRequestFinanceLog(String departmentName, String partName,FinanceRequestModel log) {
        this.departmentName = departmentName;
        this.partName = partName;
        this.log = log;
    }
    
    
}
