package com.aivle.Bookapp.datatransfer;

public record ReviewRecommendResponse(
        boolean recommended,
        long recommend,
        boolean notRecommended,
        long notRecommend
) {
}