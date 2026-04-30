package com.canteen.controller;

import com.canteen.dto.ApiResult;
import com.canteen.service.DashboardService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/overview")
    public ApiResult<Object> overview() {
        try {
            return ApiResult.success(dashboardService.overview());
        } catch (Exception ex) {
            return ApiResult.fail("python dashboard call failed: " + ex.getMessage());
        }
    }

    @GetMapping("/business")
    public ApiResult<Object> business() {
        try {
            return ApiResult.success(dashboardService.businessDashboard());
        } catch (Exception ex) {
            return ApiResult.fail("business dashboard build failed: " + ex.getMessage());
        }
    }
}
