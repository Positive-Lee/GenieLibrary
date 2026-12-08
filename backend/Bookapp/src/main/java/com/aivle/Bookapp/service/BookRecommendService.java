package com.aivle.Bookapp.service;

import com.aivle.Bookapp.domain.Book;
import com.aivle.Bookapp.domain.User;
import com.aivle.Bookapp.domain.BookRecommend;
import com.aivle.Bookapp.repository.BookRepository;
import com.aivle.Bookapp.repository.UserRepository;
import com.aivle.Bookapp.repository.BookRecommendRepository;
import com.aivle.Bookapp.datatransfer.RecommendResponse;
import com.aivle.Bookapp.exception.BookNotFoundException;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class BookRecommendService {

    private final BookRecommendRepository recommendRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;

    public BookRecommendService(
            BookRecommendRepository recommendRepository,
            BookRepository bookRepository,
            UserRepository userRepository
    ) {
        this.recommendRepository = recommendRepository;
        this.bookRepository = bookRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public RecommendResponse toggleRecommend(
            Long userId, Long bookId
    ) {
        Book book = bookRepository.findById(bookId)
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

            // 이미 추천한 경우: 추천 취소
            recommendRepository.delete(existing.get());
            recommended = false;

        } else {

            // 추천하지 않은 경우: 추천 등록
            recommendRepository.save(
                    new BookRecommend(user, book)
            );
            recommended = true;
        }

        // 현재 추천 수 조회
        long count = recommendRepository.countByBookId(bookId);

        // 기존 Book의 추천 수 갱신
        book.setRecommend(Math.toIntExact(count));

        return new RecommendResponse(recommended, count);
    }

    @Transactional(readOnly = true)
    public RecommendResponse getRecommendStatus(
            Long userId, Long bookId
    ) {
        boolean recommended =
                recommendRepository.existsByUserIdAndBookId(
                        userId, bookId
                );

        long count = recommendRepository.countByBookId(bookId);

        return new RecommendResponse(recommended, count);
    }
}