package com.canteen.service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {
    private final PythonApiService pythonApiService;

    public DashboardService(PythonApiService pythonApiService) {
        this.pythonApiService = pythonApiService;
    }

    public Map<String, Object> overview() {
        return pythonApiService.dashboardOverview();
    }

    public Map<String, Object> businessDashboard() {
        return pythonApiService.businessDashboard();
    }
}
