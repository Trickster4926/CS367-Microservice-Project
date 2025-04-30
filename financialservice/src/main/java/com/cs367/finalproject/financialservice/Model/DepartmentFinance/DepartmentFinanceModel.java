package com.cs367.finalproject.financialservice.Model.DepartmentFinance;

import com.fasterxml.jackson.annotation.JsonUnwrapped;

import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;

@Entity(name = "departmentfinance")
public class DepartmentFinanceModel {

    @EmbeddedId
    @JsonUnwrapped
    private DepartmentFinanceID id;
    private Double maximumPerPaid;
    private Double allRemainingBalance;
    private String partName;

    DepartmentFinanceModel(){}

    public DepartmentFinanceID getId() {
        return id;
    }

    public void setId(DepartmentFinanceID id) {
        this.id = id;
    }

    public Double getMaximumPerPaid() {
        return maximumPerPaid;
    }

    public void setMaximumPerPaid(Double maximumPerPaid) {
        this.maximumPerPaid = maximumPerPaid;
    }

    public Double getAllRemainingBalance() {
        return allRemainingBalance;
    }

    public void setAllRemainingBalance(Double allRemainingBalance) {
        this.allRemainingBalance = allRemainingBalance;
    }

    public String getPartName() {
        return partName;
    }

    public void setPartName(String partName) {
        this.partName = partName;
    }

    @Override
    public int hashCode() {
        final int prime = 31;
        int result = 1;
        result = prime * result + ((id == null) ? 0 : id.hashCode());
        result = prime * result + ((maximumPerPaid == null) ? 0 : maximumPerPaid.hashCode());
        result = prime * result + ((allRemainingBalance == null) ? 0 : allRemainingBalance.hashCode());
        result = prime * result + ((partName == null) ? 0 : partName.hashCode());
        return result;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj)
            return true;
        if (obj == null)
            return false;
        if (getClass() != obj.getClass())
            return false;
        DepartmentFinanceModel other = (DepartmentFinanceModel) obj;
        if (id == null) {
            if (other.id != null)
                return false;
        } else if (!id.equals(other.id))
            return false;
        if (maximumPerPaid == null) {
            if (other.maximumPerPaid != null)
                return false;
        } else if (!maximumPerPaid.equals(other.maximumPerPaid))
            return false;
        if (allRemainingBalance == null) {
            if (other.allRemainingBalance != null)
                return false;
        } else if (!allRemainingBalance.equals(other.allRemainingBalance))
            return false;
        if (partName == null) {
            if (other.partName != null)
                return false;
        } else if (!partName.equals(other.partName))
            return false;
        return true;
    }

    public DepartmentFinanceModel(DepartmentFinanceID id, Double maximumPerPaid, Double allRemainingBalance,
            String partName) {
        this.id = id;
        this.maximumPerPaid = maximumPerPaid;
        this.allRemainingBalance = allRemainingBalance;
        this.partName = partName;
    }

    
    
    



   
}
