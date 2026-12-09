package com.aivle.Bookapp.repository;

import com.aivle.Bookapp.domain.ReviewNotRecommend;
import com.aivle.Bookapp.domain.ReviewRecommend;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ReviewRecommendRepository
        extends JpaRepository<ReviewRecommend, Long> {

    Optional<ReviewRecommend> findByUserIdAndReviewId(
            Long userId, Long reviewId
    );

    boolean existsByUserIdAndReviewId(
            Long userId, Long reviewId
    );

    long countByReviewId(Long reviewId);

    void deleteByReviewId(Long reviewId);

    List<ReviewRecommend> findByReview_Book_Id(Long bookId);
}