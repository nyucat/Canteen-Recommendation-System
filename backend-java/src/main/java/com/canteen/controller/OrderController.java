package com.canteen.controller;

import com.canteen.dto.ApiResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    @GetMapping
    public ApiResult<String> list() {
        return ApiResult.success("TODO: list orders");
    }
}
