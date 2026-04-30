package com.canteen.service;

import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

@Service
public class PythonApiService {
    private final RestTemplate restTemplate = new RestTemplate();

    @Value("${python.api.base-url:http://127.0.0.1:8000}")
    private String pythonApiBaseUrl;

    public String health() {
        return restTemplate.getForObject(pythonApiBaseUrl + "/health", String.class);
    }

    public Map<String, Object> recommend(String studentId, Integer topN) {
        String uri = UriComponentsBuilder
                .fromHttpUrl(pythonApiBaseUrl + "/python/recommend")
                .queryParam("student_id", studentId)
                .queryParam("top_n", topN)
                .toUriString();
        return restTemplate.getForObject(uri, Map.class);
    }

    public Map<String, Object> dashboardOverview() {
        String uri = UriComponentsBuilder
                .fromHttpUrl(pythonApiBaseUrl + "/python/analysis/overview")
                .toUriString();
        return restTemplate.getForObject(uri, Map.class);
    }

    public Map<String, Object> association(Double minSupport, Double minConfidence, Double minLift) {
        String uri = UriComponentsBuilder
                .fromHttpUrl(pythonApiBaseUrl + "/python/analysis/association")
                .queryParam("min_support", minSupport)
                .queryParam("min_confidence", minConfidence)
                .queryParam("min_lift", minLift)
                .toUriString();
        return restTemplate.getForObject(uri, Map.class);
    }

    public Map<String, Object> clusterUser(String studentId, Integer nClusters) {
        String uri = UriComponentsBuilder
                .fromHttpUrl(pythonApiBaseUrl + "/python/cluster/user")
                .queryParam("student_id", studentId)
                .queryParam("n_clusters", nClusters)
                .toUriString();
        return restTemplate.getForObject(uri, Map.class);
    }

    public Map<String, Object> predictSales(String dishName, Integer days) {
        String uri = UriComponentsBuilder
                .fromHttpUrl(pythonApiBaseUrl + "/python/prediction/sales")
                .queryParam("dish_name", dishName)
                .queryParam("days", days)
                .toUriString();
        return restTemplate.getForObject(uri, Map.class);
    }
}
