package com.canteen.controller;

import com.canteen.dto.ApiResult;
import com.canteen.service.PythonApiService;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/analysis")
public class AnalysisController {
    private final PythonApiService pythonApiService;

    public AnalysisController(PythonApiService pythonApiService) {
        this.pythonApiService = pythonApiService;
    }

    @GetMapping("/association")
    public ApiResult<Object> association(
            @RequestParam(defaultValue = "0.01") Double minSupport,
            @RequestParam(defaultValue = "0.10") Double minConfidence,
            @RequestParam(defaultValue = "1.00") Double minLift) {
        try {
            Map<String, Object> result = pythonApiService.association(minSupport, minConfidence, minLift);
            return ApiResult.success(result);
        } catch (Exception ex) {
            return ApiResult.fail("python association call failed: " + ex.getMessage());
        }
    }

    @GetMapping("/cluster")
    public ApiResult<Object> cluster(
            @RequestParam String studentId,
            @RequestParam(defaultValue = "4") Integer nClusters) {
        try {
            Map<String, Object> result = pythonApiService.clusterUser(studentId, nClusters);
            return ApiResult.success(result);
        } catch (Exception ex) {
            return ApiResult.fail("python cluster call failed: " + ex.getMessage());
        }
    }
}
