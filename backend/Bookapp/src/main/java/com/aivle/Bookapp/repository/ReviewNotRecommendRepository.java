package com.aivle.Bookapp.repository;

import com.aivle.Bookapp.domain.BookRecommend;
import com.aivle.Bookapp.domain.ReviewNotRecommend;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ReviewNotRecommendRepository
        extends JpaRepository<ReviewNotRecommend, Long> {

    Optional<ReviewNotRecommend> findByUserIdAndReviewId(
            Long userId, Long reviewId
    );

    boolean existsByUserIdAndReviewId(
            Long userId, Long reviewId
    );

    long countByReviewId(Long reviewId);

    void deleteByReviewId(Long reviewId);

    List<ReviewNotRecommend> findByReview_Book_Id(Long bookId);
}