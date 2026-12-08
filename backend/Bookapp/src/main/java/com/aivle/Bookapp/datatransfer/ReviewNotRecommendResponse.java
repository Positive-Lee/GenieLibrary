package com.aivle.Bookapp.datatransfer;

public record ReviewNotRecommendResponse(
        boolean recommended,
        long recommend,
        boolean notRecommended,
        long notRecommend
) {
}