package com.cs367.finalproject.financialservice.Controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;

import com.cs367.finalproject.financialservice.Controller.CustomResponseModel.ModelRequestFinanceLog;
import com.cs367.finalproject.financialservice.Controller.CustomResponseModel.ModelRequestStockItems;
import com.cs367.finalproject.financialservice.Controller.CustomResponseModel.ModelStockHoldingCostReponse;
import com.cs367.finalproject.financialservice.Controller.CustomResponseModel.ModelStockHoldingProductListResponse;
import com.cs367.finalproject.financialservice.Model.DepartmentFinance.DepartmentFinanceID;
import com.cs367.finalproject.financialservice.Model.DepartmentFinance.DepartmentFinanceModel;
import com.cs367.finalproject.financialservice.Model.DepartmentFinance.DepartmentFinanceRepository;
import com.cs367.finalproject.financialservice.Model.Finance.FinanceModel;
import com.cs367.finalproject.financialservice.Model.Finance.FinanceRepository;
import com.cs367.finalproject.financialservice.Model.FinanceRequest.FinanceRequestModel;
import com.cs367.finalproject.financialservice.Model.FinanceRequest.FinanceRequestRepository;

import java.util.ArrayList;
import java.util.List;

@RestController
public class DomController {
    private final FinanceRepository repository;
    private final DepartmentFinanceRepository departmentRepository;
    private final FinanceRequestRepository requestRepository;

    private final String stockBaseURL = "http://localhost:8080";

    DomController(FinanceRepository repository, DepartmentFinanceRepository departmentFinanceRepository,
            FinanceRequestRepository requestRepository) {
        this.repository = repository;
        this.departmentRepository = departmentFinanceRepository;
        this.requestRepository = requestRepository;
    }

    @GetMapping("/dom/all")
    ResponseEntity<?> findAll() {
        ArrayList<departmentWithparts> departmentsList = new ArrayList<>();
        try {
            List<FinanceModel> financeModels = repository.findAll();
            for (FinanceModel financeModel : financeModels) {
                departmentsList.add(new departmentWithparts(financeModel,
                        departmentRepository.findByIdDepartmentId(financeModel.getDepartmentId())));
            }
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body(e.toString());
        }

        return ResponseEntity.ok(departmentsList);
    }

    @GetMapping("/dom/log/all")
    public ResponseEntity<?> getLog(){
        try{
            ArrayList<ModelRequestFinanceLog> responses = new ArrayList<>();
            List<FinanceRequestModel> logs = requestRepository.findAll();
            for(FinanceRequestModel log : logs){
            FinanceModel model = repository.findById(log.getDepartmentId()).get();
            String departmentName = model.getDepartmentName();
            DepartmentFinanceModel department = departmentRepository.findById(new DepartmentFinanceID(log.getDepartmentId(),log.getPartId())).get();
            String departmentPartName = department.getPartName();
               responses.add(new ModelRequestFinanceLog(departmentName , departmentPartName , log));
            }

            return ResponseEntity.ok(responses);
        }catch(Exception e){
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("Server Error " + e.toString());
        }
        // return ResponseEntity.ok(requestRepository.findAll());
    }

    @GetMapping("/dom/stock/all")

    public ResponseEntity<?> getStock() {

        RestTemplate restTemplate = new RestTemplate();
        final String URL = stockBaseURL + "/api/v1/stock-sv/stock/product/list";
        try {
            ModelStockHoldingProductListResponse[] response = restTemplate.getForObject(URL,
                    ModelStockHoldingProductListResponse[].class);
            if (response == null || response.length == 0) {
                return ResponseEntity.status(404).body("Not found stock list");
            }
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Server Error " + e.toString());
        }

    }

    @GetMapping("/dom/stock/cost")

    public ResponseEntity<?> getCost() {
        RestTemplate restTemplate = new RestTemplate();
        final String URL = stockBaseURL + "/api/v1/stock-sv/cost";

        try {
            ModelStockHoldingCostReponse[] response = restTemplate.getForObject(URL,
                    ModelStockHoldingCostReponse[].class);
            if (response == null || response.length == 0) {
                return ResponseEntity.status(404).body("Not found");
            }
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(500).body(e.toString());
        }

    }

    @PostMapping("/dom/stock/request")

    public ResponseEntity<String> requestStock(@RequestBody ModelRequestStockItems body) {
        RestTemplate restTemplate = new RestTemplate();
        final String URL = stockBaseURL + "/api/v1/stock-sv/stock/req-item";

        HttpEntity<ModelRequestStockItems> request = new HttpEntity<>(body);

        try {
            String response = restTemplate.postForObject(URL, request, String.class);
            return ResponseEntity.ok(String.format("request %s succeeded.", response));
        } 
        catch(HttpClientErrorException.NotFound e){
            return ResponseEntity.status(404)
                    .body(e.getResponseBodyAsString());
        }
        catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body(String.format("Error: Server Error " + e.toString()));
            
        }

    }

    public static class departmentWithparts {
        private FinanceModel departments;
        private List<DepartmentFinanceModel> departmentParts;

        departmentWithparts() {
        }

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

}
