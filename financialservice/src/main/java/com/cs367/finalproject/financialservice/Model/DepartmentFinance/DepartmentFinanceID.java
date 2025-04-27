package com.cs367.finalproject.financialservice.Model.DepartmentFinance;

import java.io.Serializable;


public class DepartmentFinanceID implements Serializable{
    private Integer departmentId;
    private Integer partId;
    public DepartmentFinanceID(){}

    public DepartmentFinanceID(Integer departmentId , Integer partId){
        this.partId = partId;
        this.departmentId = departmentId;
    }
    public Integer getDepartmentId() {
        return departmentId;
    }
    public void setDepartmentId(Integer departmentId) {
        this.departmentId = departmentId;
    }
    public Integer getPartId() {
        return partId;
    }
    public void setPartId(Integer partId) {
        this.partId = partId;
    }
    @Override
    public int hashCode() {
        final int prime = 31;
        int result = 1;
        result = prime * result + ((departmentId == null) ? 0 : departmentId.hashCode());
        result = prime * result + ((partId == null) ? 0 : partId.hashCode());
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
        DepartmentFinanceID other = (DepartmentFinanceID) obj;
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
        return true;
    }
}
