package com.cs367.finalproject.financialservice.Controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import com.cs367.finalproject.financialservice.Controller.CustomResponseModel.ModelStockHoldingProductListResponse;
import com.cs367.finalproject.financialservice.Model.DepartmentFinance.DepartmentFinanceModel;
import com.cs367.finalproject.financialservice.Model.DepartmentFinance.DepartmentFinanceRepository;
import com.cs367.finalproject.financialservice.Model.Finance.FinanceModel;
import com.cs367.finalproject.financialservice.Model.Finance.FinanceRepository;

import lombok.Getter;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@RestController
public class DomController {
    private final FinanceRepository repository;
    private final DepartmentFinanceRepository departmentRepository;

    DomController(FinanceRepository repository, DepartmentFinanceRepository departmentFinanceRepository) {
        this.repository = repository;
        this.departmentRepository = departmentFinanceRepository;
    }

    @GetMapping("/dom/all")
    ArrayList<departmentWithparts> findAll(){
        ArrayList<departmentWithparts> departmentsList = new ArrayList<>();
        List<FinanceModel> financeModels = repository.findAll();
        for(FinanceModel financeModel : financeModels){
            departmentsList.add(new departmentWithparts(financeModel 
            , departmentRepository.findByIdDepartmentId(financeModel.getDepartmentId())));
        }
        return departmentsList;
    }
    
    public static class departmentWithparts{
        private FinanceModel departments;
        private List<DepartmentFinanceModel> departmentParts;
        departmentWithparts(){}

        
        public departmentWithparts(FinanceModel departments, List<DepartmentFinanceModel> departmentParts) {
            this.departments = departments;
            this.departmentParts = departmentParts;
        }

        

        @Override
        public int hashCode() {
            final int prime = 31;
            int result = 1;
            result = prime * result + ((departments == null) ? 0 : departments.hashCode());
            result = prime * result + ((departmentParts == null) ? 0 : departmentParts.hashCode());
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
            departmentWithparts other = (departmentWithparts) obj;
            if (departments == null) {
                if (other.departments != null)
                    return false;
            } else if (!departments.equals(other.departments))
                return false;
            if (departmentParts == null) {
                if (other.departmentParts != null)
                    return false;
            } else if (!departmentParts.equals(other.departmentParts))
                return false;
            return true;
        }


        public FinanceModel getDepartments() {
            return departments;
        }
        public void setDepartments(FinanceModel departments) {
            this.departments = departments;
        }
        public List<DepartmentFinanceModel> getDepartmentParts() {
            return departmentParts;
        }
        public void setDepartmentParts(ArrayList<DepartmentFinanceModel> departmentParts) {
            this.departmentParts = departmentParts;
        }

    }
    @GetMapping("/dom/stockreq")

    public ModelStockHoldingProductListResponse[] getStock(){
        
        RestTemplate restTemplate = new RestTemplate();
        final String URL = "http://localhost:8080/api/v1/stock-sv/stock/product/list";
        ModelStockHoldingProductListResponse[] response = restTemplate.getForObject(URL, ModelStockHoldingProductListResponse[].class);

        return response;
    }
    
   
}
