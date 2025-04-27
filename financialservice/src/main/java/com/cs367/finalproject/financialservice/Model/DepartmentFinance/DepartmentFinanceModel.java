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

    DepartmentFinanceModel(){}

    public DepartmentFinanceID getId() {
        return id;
    }

    @Override
    public int hashCode() {
        final int prime = 31;
        int result = 1;
        result = prime * result + ((id == null) ? 0 : id.hashCode());
        result = prime * result + ((maximumPerPaid == null) ? 0 : maximumPerPaid.hashCode());
        result = prime * result + ((allRemainingBalance == null) ? 0 : allRemainingBalance.hashCode());
        return result;
    }

    public DepartmentFinanceModel(DepartmentFinanceID id, Double maximumPerPaid, Double allRemainingBalance) {
        this.id = id;
        this.maximumPerPaid = maximumPerPaid;
        this.allRemainingBalance = allRemainingBalance;
    }

    @Override
    public String toString() {
        return "DepartmentFinanceModel [id=" + id + ", maximumPerPaid=" + maximumPerPaid + ", allRemainingBalance="
                + allRemainingBalance + "]";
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
        return true;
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
    
    



   
}
