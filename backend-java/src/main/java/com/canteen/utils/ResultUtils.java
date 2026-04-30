package com.canteen.utils;

import com.canteen.dto.ApiResult;

public class ResultUtils {
    private ResultUtils() {}

    public static <T> ApiResult<T> ok(T data) {
        return ApiResult.success(data);
    }
}
