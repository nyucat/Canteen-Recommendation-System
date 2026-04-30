package com.canteen.controller;

import com.canteen.dto.ApiResult;
import com.canteen.service.PythonApiService;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/recommend")
public class RecommendController {
    private final PythonApiService pythonApiService;

    public RecommendController(PythonApiService pythonApiService) {
        this.pythonApiService = pythonApiService;
    }

    @GetMapping
    public ApiResult<Object> recommend(
            @RequestParam String studentId,
            @RequestParam(defaultValue = "6") Integer topN) {
        try {
            Map<String, Object> result = pythonApiService.recommend(studentId, topN);
            return ApiResult.success(result);
        } catch (Exception ex) {
            return ApiResult.fail("python recommend call failed: " + ex.getMessage());
        }
    }
}
