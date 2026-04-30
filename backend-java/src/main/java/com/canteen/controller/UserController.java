package com.canteen.controller;

import com.canteen.dto.ApiResult;
import com.canteen.dto.LoginDTO;
import com.canteen.service.UserService;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public ApiResult<List<Map<String, Object>>> list() {
        return ApiResult.success(userService.studentDirectory());
    }

    @PostMapping("/login")
    public ApiResult<Map<String, Object>> login(@RequestBody LoginDTO loginDTO) {
        Map<String, Object> result = new LinkedHashMap<>();
        String username = loginDTO.getUsername() == null ? "" : loginDTO.getUsername().trim();
        String role = loginDTO.getRole() == null || loginDTO.getRole().isBlank()
                ? inferRole(username)
                : loginDTO.getRole().trim();

        result.put("userId", "student".equals(role) ? 101 : 1);
        result.put("role", role);
        result.put("studentId", "student".equals(role) ? resolveStudentId(username) : "");
        result.put("displayName", username.isEmpty() ? defaultDisplayName(role) : username);
        return ApiResult.success(result);
    }

    private String inferRole(String username) {
        if (username.startsWith("admin")) {
            return "admin";
        }
        if (username.startsWith("manager")) {
            return "manager";
        }
        return "student";
    }

    private String defaultDisplayName(String role) {
        if ("admin".equals(role)) {
            return "食堂管理员";
        }
        if ("manager".equals(role)) {
            return "后勤管理";
        }
        return "示例同学";
    }

    private String resolveStudentId(String username) {
        if (username == null || username.isBlank()) {
            return "S0101";
        }
        String normalized = username.trim().toUpperCase();
        if (normalized.matches("S\\d{4}")) {
            return normalized;
        }
        java.util.regex.Matcher matcher = java.util.regex.Pattern.compile("(\\d{4})$").matcher(normalized);
        if (matcher.find()) {
            return "S" + matcher.group(1);
        }
        return "S0101";
    }
}
