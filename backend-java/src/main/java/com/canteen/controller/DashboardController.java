package com.canteen.controller;

import com.canteen.dto.ApiResult;
import com.canteen.service.PythonApiService;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final PythonApiService pythonApiService;

    public DashboardController(PythonApiService pythonApiService) {
        this.pythonApiService = pythonApiService;
    }

    @GetMapping("/overview")
    public ApiResult<Object> overview() {
        try {
            Map<String, Object> result = pythonApiService.dashboardOverview();
            return ApiResult.success(result);
        } catch (Exception ex) {
            return ApiResult.fail("python dashboard call failed: " + ex.getMessage());
        }
    }
}
