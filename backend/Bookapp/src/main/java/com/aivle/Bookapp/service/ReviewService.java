package com.aivle.Bookapp.service;

import com.aivle.Bookapp.domain.Book;
import com.aivle.Bookapp.domain.Review;
import com.aivle.Bookapp.domain.User;
import com.aivle.Bookapp.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.util.Map;
import java.util.HashMap;
import java.util.List;
import com.aivle.Bookapp.datatransfer.ReviewResponse;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;

    private final ReviewRecommendRepository recommendRepository;
    private final ReviewNotRecommendRepository notRecommendRepository;

    // 특정 도서의 리뷰 조회
    @Transactional(readOnly = true)
    public List<ReviewResponse> findByBookId(Long bookId) {
        return reviewRepository.findByBook_Id(bookId)
                .stream()
                .map(ReviewResponse::new)
                .collect(Collectors.toList());
    }

    // 리뷰 등록
    @Transactional
    public Review create(Long bookId, String content, Long userId) {

        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "도서를 찾을 수 없습니다."));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "회원을 찾을 수 없습니다."));

        Review review = new Review();
        review.setBook(book);
        review.setUser(user);
        review.setContent(content);

        return reviewRepository.save(review);
    }

    // 책별 리뷰 개수 조회
    @Transactional(readOnly = true)
    public Map<Long, Long> countReviewsByBook() {
        Map<Long, Long> counts = new HashMap<>();

        for (Object[] row : reviewRepository.countReviewsByBook()) {
            Long bookId = (Long) row[0];
            Long count = (Long) row[1];

            counts.put(bookId, count);
        }

        return counts;
    }
    // 리뷰 삭제
    /*@Transactional
    public void delete(Long reviewId, Long userId) {

        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "리뷰를 찾을 수 없습니다."));

        // 로그인한 회원이 리뷰 작성자인지 확인
        if (!review.getUser().getId().equals(userId)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN, "본인이 작성한 리뷰만 삭제할 수 있습니다.");
        }

        reviewRepository.delete(review);
    }*/
    // 리뷰 삭제
    @Transactional
    public void delete(Long reviewId, Long userId) {

        Review review = reviewRepository.findByIdForUpdate(reviewId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "리뷰를 찾을 수 없습니다."));

        // 로그인한 회원이 리뷰 작성자인지 확인
        if (!review.getUser().getId().equals(userId)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "본인이 작성한 리뷰만 삭제할 수 있습니다.");
        }

        // 추가: 해당 리뷰의 추천 기록 삭제
        recommendRepository.deleteByReviewId(reviewId);

        // 추가: 해당 리뷰의 비추천 기록 삭제
        notRecommendRepository.deleteByReviewId(reviewId);

        // 기존 리뷰 삭제
        reviewRepository.delete(review);
    }

    // 리뷰 수정
    @Transactional
    public ReviewResponse update(Long reviewId, String content, Long userId) {

        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "리뷰를 찾을 수 없습니다."));

        // 본인이 작성한 리뷰인지 확인
        if (!review.getUser().getId().equals(userId)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "본인이 작성한 리뷰만 수정할 수 있습니다.");
        }

        // 빈 내용으로 수정하는 것 방지
        if (content == null || content.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "리뷰 내용을 입력해주세요.");
        }

        review.setContent(content.trim());

        return new ReviewResponse(review);
    }

}