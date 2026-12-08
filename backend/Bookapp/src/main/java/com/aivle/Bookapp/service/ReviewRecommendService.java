package com.aivle.Bookapp.service;

import com.aivle.Bookapp.domain.Review;
import com.aivle.Bookapp.domain.User;
import com.aivle.Bookapp.domain.ReviewRecommend;
import com.aivle.Bookapp.repository.ReviewRepository;
import com.aivle.Bookapp.repository.UserRepository;
import com.aivle.Bookapp.repository.ReviewRecommendRepository;
import com.aivle.Bookapp.repository.ReviewNotRecommendRepository;
import com.aivle.Bookapp.datatransfer.ReviewRecommendResponse;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ReviewRecommendService {

    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;
    private final ReviewRecommendRepository recommendRepository;
    private final ReviewNotRecommendRepository notRecommendRepository;

    // 추천 등록 및 취소
    @Transactional
    public ReviewRecommendResponse toggleRecommend(
            Long userId, Long reviewId
    ) {

        // 리뷰 조회 및 잠금
        Review review = reviewRepository.findByIdForUpdate(reviewId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "리뷰를 찾을 수 없습니다."
                ));

        // 회원 조회
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "회원을 찾을 수 없습니다."
                ));

        // 기존 추천 기록 확인
        Optional<ReviewRecommend> existing =
                recommendRepository.findByUserIdAndReviewId(
                        userId, reviewId
                );

        boolean recommended;

        if (existing.isPresent()) {

            // 이미 추천했다면 추천 취소
            recommendRepository.delete(existing.get());

            recommended = false;

        } else {

            // 기존 비추천 기록이 있다면 삭제
            notRecommendRepository
                    .findByUserIdAndReviewId(userId, reviewId)
                    .ifPresent(notRecommendRepository::delete);

            // 추천 등록
            recommendRepository.save(
                    new ReviewRecommend(user, review)
            );

            recommended = true;
        }

        // 비추천 상태 확인
        boolean notRecommended =
                notRecommendRepository.existsByUserIdAndReviewId(
                        userId, reviewId
                );

        // 전체 추천·비추천 수 조회
        long recommend =
                recommendRepository.countByReviewId(reviewId);

        long notRecommend =
                notRecommendRepository.countByReviewId(reviewId);

        // Review Entity의 추천·비추천 수 갱신
        review.setRecommend(Math.toIntExact(recommend));
        review.setNotRecommend(Math.toIntExact(notRecommend));

        return new ReviewRecommendResponse(
                recommended,
                recommend,
                notRecommended,
                notRecommend
        );
    }

    // 추천·비추천 상태 조회
    @Transactional(readOnly = true)
    public ReviewRecommendResponse getRecommendStatus(
            Long userId, Long reviewId
    ) {

        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "리뷰를 찾을 수 없습니다."
                ));

        boolean recommended =
                recommendRepository.existsByUserIdAndReviewId(
                        userId, reviewId
                );

        boolean notRecommended =
                notRecommendRepository.existsByUserIdAndReviewId(
                        userId, reviewId
                );

        return new ReviewRecommendResponse(
                recommended,
                review.getRecommend(),
                notRecommended,
                review.getNotRecommend()
        );
    }
}