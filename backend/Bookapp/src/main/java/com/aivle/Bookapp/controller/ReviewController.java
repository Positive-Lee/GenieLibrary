package com.aivle.Bookapp.controller;

import com.aivle.Bookapp.domain.Review;
import com.aivle.Bookapp.service.ReviewService;
import com.aivle.Bookapp.service.TokenService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.Map;
import java.util.List;
import com.aivle.Bookapp.datatransfer.ReviewResponse;

@RestController
@RequiredArgsConstructor
@RequestMapping("/reviews")
public class ReviewController {

    private final ReviewService reviewService;
    private final TokenService tokenService;

    // 특정 도서의 리뷰 조회
    @GetMapping
    public List<ReviewResponse> getReviews(@RequestParam Long bookId) {
        return reviewService.findByBookId(bookId);
    }

    // 리뷰 등록
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ReviewResponse createReview(
            @RequestBody Map<String, Object> request,
            @RequestHeader(value = "Authorization", required = false)
            String authorization
    ) {
        Long userId = tokenService.validateToken(authorization);

        Object bookIdValue = request.get("bookId");
        Object contentValue = request.get("content");

        if (!(bookIdValue instanceof Number)
                || !(contentValue instanceof String)
                || ((String) contentValue).isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "도서 ID와 리뷰 내용을 확인해주세요."
            );
        }

        Long bookId = ((Number) bookIdValue).longValue();
        String content = ((String) contentValue).trim();

        return new ReviewResponse(
                reviewService.create(bookId, content, userId)
        );
    }
    // 책별 리뷰 개수 조회
    @GetMapping("/counts")
    public Map<Long, Long> getReviewCounts() {
        return reviewService.countReviewsByBook();
    }
    // 리뷰 삭제
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteReview(
            @PathVariable Long id,
            @RequestHeader(value = "Authorization", required = false)
            String authorization
    ) {
        Long userId = tokenService.validateToken(authorization);

        reviewService.delete(id, userId);
    }
    // 리뷰 수정
    @PatchMapping("/{id}")
    public ReviewResponse updateReview(
            @PathVariable Long id,
            @RequestBody Map<String, Object> request,
            @RequestHeader(value = "Authorization", required = false)
            String authorization
    ) {
        // 로그인 토큰으로 회원 ID 확인
        Long userId = tokenService.validateToken(authorization);

        Object contentValue = request.get("content");

        if (!(contentValue instanceof String)
                || ((String) contentValue).isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "리뷰 내용을 입력해주세요."
            );
        }

        String content = ((String) contentValue).trim();

        return reviewService.update(id, content, userId);
    }
}