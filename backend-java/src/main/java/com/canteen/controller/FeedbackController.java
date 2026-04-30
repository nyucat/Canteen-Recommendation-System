package com.canteen.controller;

import com.canteen.dto.ApiResult;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {
    @PostMapping
    public ApiResult<String> submit() {
        return ApiResult.success("TODO: submit feedback");
    }
}
