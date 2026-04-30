package com.canteen.controller;

import com.canteen.dto.ApiResult;
import com.canteen.dto.FeedbackDTO;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {
    @PostMapping
    public ApiResult<Map<String, Object>> submit(@RequestBody FeedbackDTO feedbackDTO) {
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("success", true);
        result.put("studentId", feedbackDTO.getStudentId());
        result.put("dishName", feedbackDTO.getDishName());
        result.put("score", feedbackDTO.getScore());
        result.put("comment", feedbackDTO.getComment());
        result.put("message", "feedback accepted");
        return ApiResult.success(result);
    }
}
