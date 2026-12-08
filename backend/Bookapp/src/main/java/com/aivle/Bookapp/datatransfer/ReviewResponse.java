package com.aivle.Bookapp.datatransfer;

import com.aivle.Bookapp.domain.Review;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class ReviewResponse {

    private final Long id;
    private final Long bookId;
    private final Long userId;
    private final String nickname;
    private final String content;
    private final int recommend;
    private final int notRecommend;
    private final LocalDateTime createdAt;
    private final LocalDateTime updatedAt;

    public ReviewResponse(Review review) {
        this.id = review.getId();
        this.bookId = review.getBook().getId();
        this.userId = review.getUser().getId();
        this.nickname = review.getUser().getNickname();
        this.content = review.getContent();
        this.recommend = review.getRecommend();
        this.notRecommend = review.getNotRecommend();
        this.createdAt = review.getCreatedAt();
        this.updatedAt = review.getUpdatedAt();
    }
}