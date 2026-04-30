package com.canteen.service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;

@Service
public class PredictionService {
    private final PythonApiService pythonApiService;

    public PredictionService(PythonApiService pythonApiService) {
        this.pythonApiService = pythonApiService;
    }

    public Map<String, Object> sales(String dishName, Integer days) {
        return pythonApiService.predictSales(dishName, days);
    }

    @SuppressWarnings("unchecked")
    public List<Map<String, Object>> preparationSuggestion(String dishName, Integer days) {
        Map<String, Object> prediction = sales(dishName, days);
        Object rawSeries = prediction.get("series");
        List<Map<String, Object>> normalized = new ArrayList<>();
        if (rawSeries instanceof List<?> series) {
            for (Object item : series) {
                if (item instanceof Map<?, ?> row) {
                    Map<String, Object> normalizedRow = new LinkedHashMap<>();
                    normalizedRow.put("date", row.get("date"));
                    normalizedRow.put("dishName", row.getOrDefault("dish_name", dishName));
                    normalizedRow.put("predictSales", row.getOrDefault("predict_sales", 0));
                    normalizedRow.put("suggestedQuantity", row.getOrDefault("suggested_quantity", 0));
                    normalizedRow.put("riskLevel", row.getOrDefault("risk_level", "normal"));
                    normalizedRow.put("suggestion", row.getOrDefault("suggestion", "keep stable"));
                    normalized.add(normalizedRow);
                }
            }
        }
        return normalized;
    }
}
