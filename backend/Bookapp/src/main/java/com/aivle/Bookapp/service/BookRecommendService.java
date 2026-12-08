package com.aivle.Bookapp.service;

import com.aivle.Bookapp.domain.Book;
import com.aivle.Bookapp.domain.User;
import com.aivle.Bookapp.domain.BookRecommend;
import com.aivle.Bookapp.repository.BookNotRecommendRepository;
import com.aivle.Bookapp.repository.BookRepository;
import com.aivle.Bookapp.repository.UserRepository;
import com.aivle.Bookapp.repository.BookRecommendRepository;
import com.aivle.Bookapp.datatransfer.RecommendResponse;
import com.aivle.Bookapp.exception.BookNotFoundException;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class BookRecommendService {

    private final BookRecommendRepository recommendRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;
    private final BookNotRecommendRepository notRecommendRepository;

    @Transactional
    public RecommendResponse toggleRecommend(
            Long userId, Long bookId
    ) {
        Book book = bookRepository.findByIdForUpdate(bookId)
                .orElseThrow(() ->
                        new BookNotFoundException(bookId));

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "존재하지 않는 회원입니다."
                        ));

        Optional<BookRecommend> existing =
                recommendRepository.findByUserIdAndBookId(
                        userId, bookId
                );

        boolean recommended;

        if (existing.isPresent()) {

            // 기존 추천 취소
            recommendRepository.delete(existing.get());
            recommended = false;

        } else {

            // 기존 비추천 기록이 있다면 삭제
            notRecommendRepository
                    .findByUserIdAndBookId(userId, bookId)
                    .ifPresent(notRecommendRepository::delete);

            // 추천 등록
            recommendRepository.save(
                    new BookRecommend(user, book)
            );

            recommended = true;
        }

        // 현재 비추천 상태 확인
        boolean notRecommended =
                notRecommendRepository.existsByUserIdAndBookId(
                        userId, bookId
                );

        // 추천 수 계산
        long recommendCount =
                recommendRepository.countByBookId(bookId);

        // 비추천 수 계산
        long notRecommendCount =
                notRecommendRepository.countByBookId(bookId);

        // Book 데이터 갱신
        book.setRecommend(Math.toIntExact(recommendCount));
        book.setNotRecommend(Math.toIntExact(notRecommendCount));

        // 추천·비추천 정보 모두 반환
        return new RecommendResponse(
                recommended,
                recommendCount,
                notRecommended,
                notRecommendCount
        );
    }

    @Transactional(readOnly = true)
    public RecommendResponse getRecommendStatus(
            Long userId, Long bookId
    ) {
        boolean recommended =
                recommendRepository.existsByUserIdAndBookId(
                        userId, bookId
                );

        boolean notRecommended =
                notRecommendRepository.existsByUserIdAndBookId(
                        userId, bookId
                );

        long recommendCount =
                recommendRepository.countByBookId(bookId);

        long notRecommendCount =
                notRecommendRepository.countByBookId(bookId);

        return new RecommendResponse(
                recommended,
                recommendCount,
                notRecommended,
                notRecommendCount
        );
    }
}