package com.canteen.controller;

import com.canteen.dto.ApiResult;
import com.canteen.service.AnalysisService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/analysis")
public class AnalysisController {
    private final AnalysisService analysisService;

    public AnalysisController(AnalysisService analysisService) {
        this.analysisService = analysisService;
    }

    @GetMapping("/association")
    public ApiResult<Object> association(
            @RequestParam(defaultValue = "0.01") Double minSupport,
            @RequestParam(defaultValue = "0.10") Double minConfidence,
            @RequestParam(defaultValue = "1.00") Double minLift) {
        try {
            return ApiResult.success(mapOf("rules", analysisService.association(minSupport, minConfidence, minLift)));
        } catch (Exception ex) {
            return ApiResult.fail("python association call failed: " + ex.getMessage());
        }
    }

    @GetMapping("/cluster")
    public ApiResult<Object> cluster(
            @RequestParam String studentId,
            @RequestParam(defaultValue = "4") Integer nClusters) {
        try {
            java.util.Map<String, Object> profile = analysisService.userCluster(studentId, nClusters);
            return ApiResult.success(mapOf(
                    "student_id", studentId,
                    "cluster", profile.get("current_cluster")
            ));
        } catch (Exception ex) {
            return ApiResult.fail("python cluster call failed: " + ex.getMessage());
        }
    }

    @GetMapping("/personal-report")
    public ApiResult<Object> personalReport(@RequestParam(defaultValue = "S0101") String studentId) {
        return ApiResult.success(analysisService.personalReport(studentId));
    }

    @GetMapping("/budget-health")
    public ApiResult<Object> budgetHealth(@RequestParam(defaultValue = "S0101") String studentId) {
        return ApiResult.success(analysisService.budgetHealth(studentId));
    }

    @GetMapping("/dish-analysis")
    public ApiResult<Object> dishAnalysis() {
        return ApiResult.success(analysisService.dishAnalysis());
    }

    @GetMapping("/time-analysis")
    public ApiResult<Object> timeAnalysis() {
        return ApiResult.success(analysisService.timeAnalysis());
    }

    @GetMapping("/user-cluster")
    public ApiResult<Object> userCluster(
            @RequestParam(defaultValue = "S0101") String studentId,
            @RequestParam(defaultValue = "4") Integer nClusters) {
        return ApiResult.success(analysisService.userCluster(studentId, nClusters));
    }

    private java.util.Map<String, Object> mapOf(Object... kv) {
        java.util.Map<String, Object> map = new java.util.LinkedHashMap<>();
        for (int i = 0; i < kv.length - 1; i += 2) {
            map.put(String.valueOf(kv[i]), kv[i + 1]);
        }
        return map;
    }
}
