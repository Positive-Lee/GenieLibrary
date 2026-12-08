package com.aivle.Bookapp.datatransfer;

public record NotRecommendResponse(
        boolean recommended,
        long recommend,
        boolean notRecommended,
        long notRecommend
) {
}