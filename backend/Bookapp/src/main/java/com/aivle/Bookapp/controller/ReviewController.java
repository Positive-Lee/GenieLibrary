package com.aivle.Bookapp.controller;

import com.aivle.Bookapp.domain.Review;
import com.aivle.Bookapp.service.ReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/reviews")
public class ReviewController {

    private final ReviewService reviewService;

    // 특정 도서의 리뷰 조회
    @GetMapping
    public List<Review> getReviews(@RequestParam Long bookId) {
        return reviewService.findByBookId(bookId);
    }
}