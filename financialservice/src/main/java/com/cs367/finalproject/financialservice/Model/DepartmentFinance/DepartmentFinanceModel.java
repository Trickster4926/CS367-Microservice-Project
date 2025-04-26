package com.cs367.finalproject.financialservice.Model.DepartmentFinance;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity(name = "departmentFinance")
public class DepartmentFinanceModel {
    private @Id Integer departmentId;
    private @Id Integer partId;
    private Integer allRemainingBalance;
    private Integer maximumPerPaid;

    DepartmentFinanceModel(){}
    public Integer getDepartmentId() {
        return departmentId;
    }
    public void setDepartmentId(Integer departmentId) {
        this.departmentId = departmentId;
    }
    public DepartmentFinanceModel(Integer departmentId, Integer partId, Integer allRemainingBalance,
            Integer maximumPerPaid) {
        this.departmentId = departmentId;
        this.partId = partId;
        this.allRemainingBalance = allRemainingBalance;
        this.maximumPerPaid = maximumPerPaid;
    }
    @Override
    public String toString() {
        return "DepartmentFinanceModel [departmentId=" + departmentId + ", partId=" + partId + ", allRemainingBalance="
                + allRemainingBalance + ", maximumPerPaid=" + maximumPerPaid + "]";
    }
    @Override
    public int hashCode() {
        final int prime = 31;
        int result = 1;
        result = prime * result + ((departmentId == null) ? 0 : departmentId.hashCode());
        result = prime * result + ((partId == null) ? 0 : partId.hashCode());
        result = prime * result + ((allRemainingBalance == null) ? 0 : allRemainingBalance.hashCode());
        result = prime * result + ((maximumPerPaid == null) ? 0 : maximumPerPaid.hashCode());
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
        if (departmentId == null) {
            if (other.departmentId != null)
                return false;
        } else if (!departmentId.equals(other.departmentId))
            return false;
        if (partId == null) {
            if (other.partId != null)
                return false;
        } else if (!partId.equals(other.partId))
            return false;
        if (allRemainingBalance == null) {
            if (other.allRemainingBalance != null)
                return false;
        } else if (!allRemainingBalance.equals(other.allRemainingBalance))
            return false;
        if (maximumPerPaid == null) {
            if (other.maximumPerPaid != null)
                return false;
        } else if (!maximumPerPaid.equals(other.maximumPerPaid))
            return false;
        return true;
    }
    public Integer getPartId() {
        return partId;
    }
    public void setPartId(Integer partId) {
        this.partId = partId;
    }
    public Integer getAllRemainingBalance() {
        return allRemainingBalance;
    }
    public void setAllRemainingBalance(Integer allRemainingBalance) {
        this.allRemainingBalance = allRemainingBalance;
    }
    public Integer getMaximumPerPaid() {
        return maximumPerPaid;
    }
    public void setMaximumPerPaid(Integer maximumPerPaid) {
        this.maximumPerPaid = maximumPerPaid;
    }

}
