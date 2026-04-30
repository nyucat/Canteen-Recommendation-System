package com.canteen.service;

import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;

@Service
public class AnalysisService {
    private final PythonApiService pythonApiService;

    public AnalysisService(PythonApiService pythonApiService) {
        this.pythonApiService = pythonApiService;
    }

    public Map<String, Object> personalReport(String studentId) {
        return pythonApiService.personalReport(studentId);
    }

    public Map<String, Object> budgetHealth(String studentId) {
        return pythonApiService.budgetHealth(studentId);
    }

    public List<Map<String, Object>> dishAnalysis() {
        return pythonApiService.dishAnalysis();
    }

    public Map<String, Object> timeAnalysis() {
        return pythonApiService.timeAnalysis();
    }

    @SuppressWarnings("unchecked")
    public List<Map<String, Object>> association(Double minSupport, Double minConfidence, Double minLift) {
        Map<String, Object> result = pythonApiService.association(minSupport, minConfidence, minLift);
        Object rules = result.get("rules");
        if (rules instanceof List<?> ruleList) {
            return (List<Map<String, Object>>) ruleList;
        }
        return List.of();
    }

    public Map<String, Object> userCluster(String studentId, Integer nClusters) {
        return pythonApiService.clusterProfile(studentId, nClusters);
    }
}
