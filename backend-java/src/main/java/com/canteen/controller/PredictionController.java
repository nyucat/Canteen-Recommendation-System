package com.canteen.controller;

import com.canteen.dto.ApiResult;
import com.canteen.service.PredictionService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/prediction")
public class PredictionController {
    private final PredictionService predictionService;

    public PredictionController(PredictionService predictionService) {
        this.predictionService = predictionService;
    }

    @GetMapping("/sales")
    public ApiResult<Object> sales(
            @RequestParam String dishName,
            @RequestParam(defaultValue = "7") Integer days) {
        try {
            return ApiResult.success(predictionService.sales(dishName, days));
        } catch (Exception ex) {
            return ApiResult.fail("python prediction call failed: " + ex.getMessage());
        }
    }

    @GetMapping("/preparation-suggestion")
    public ApiResult<Object> preparationSuggestion(
            @RequestParam(defaultValue = "黄焖鸡米饭") String dishName,
            @RequestParam(defaultValue = "7") Integer days) {
        try {
            return ApiResult.success(predictionService.preparationSuggestion(dishName, days));
        } catch (Exception ex) {
            return ApiResult.fail("preparation suggestion build failed: " + ex.getMessage());
        }
    }
}
