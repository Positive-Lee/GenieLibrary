package com.aivle.Bookapp.repository;

import com.aivle.Bookapp.domain.ReviewRecommend;
import org.springframework.data.jpa.repository.JpaRepository;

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
}