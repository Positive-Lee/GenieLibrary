package com.aivle.Bookapp.datatransfer;

public record RecommendResponse(
        boolean recommended,
        long recommend
) {
}