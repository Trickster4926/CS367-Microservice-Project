package com.cs367.finalproject.financialservice.Model.DepartmentFinance;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DepartmentFinanceRepository extends JpaRepository<DepartmentFinanceModel,DepartmentFinanceID> {
    List<DepartmentFinanceModel> findByIdDepartmentId(Integer departmentId);

    
}
