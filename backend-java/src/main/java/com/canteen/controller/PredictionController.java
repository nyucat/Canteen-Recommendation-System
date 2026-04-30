package com.canteen.controller;

import com.canteen.dto.ApiResult;
import com.canteen.service.PythonApiService;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/prediction")
public class PredictionController {
    private final PythonApiService pythonApiService;

    public PredictionController(PythonApiService pythonApiService) {
        this.pythonApiService = pythonApiService;
    }

    @GetMapping("/sales")
    public ApiResult<Object> sales(
            @RequestParam String dishName,
            @RequestParam(defaultValue = "7") Integer days) {
        try {
            Map<String, Object> result = pythonApiService.predictSales(dishName, days);
            return ApiResult.success(result);
        } catch (Exception ex) {
            return ApiResult.fail("python prediction call failed: " + ex.getMessage());
        }
    }
}
