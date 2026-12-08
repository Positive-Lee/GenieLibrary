package com.aivle.Bookapp.datatransfer;

public record NotRecommendResponse(
        boolean notRecommended,
        long notRecommend
) {
}