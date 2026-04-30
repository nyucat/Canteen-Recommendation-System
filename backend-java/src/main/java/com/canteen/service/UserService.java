package com.canteen.service;

import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    private final PythonApiService pythonApiService;

    public UserService(PythonApiService pythonApiService) {
        this.pythonApiService = pythonApiService;
    }

    public List<Map<String, Object>> studentDirectory() {
        return pythonApiService.studentDirectory();
    }
}
