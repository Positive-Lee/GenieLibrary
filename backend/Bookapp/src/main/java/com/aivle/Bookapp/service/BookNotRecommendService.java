package com.aivle.Bookapp.service;

import com.aivle.Bookapp.domain.Book;
import com.aivle.Bookapp.domain.User;
import com.aivle.Bookapp.domain.BookNotRecommend;
import com.aivle.Bookapp.repository.BookRepository;
import com.aivle.Bookapp.repository.UserRepository;
import com.aivle.Bookapp.repository.BookNotRecommendRepository;
import com.aivle.Bookapp.datatransfer.NotRecommendResponse;
import com.aivle.Bookapp.exception.BookNotFoundException;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class BookNotRecommendService {

    private final BookNotRecommendRepository notRecommendRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;

    public BookNotRecommendService(
            BookNotRecommendRepository notRecommendRepository,
            BookRepository bookRepository,
            UserRepository userRepository
    ) {
        this.notRecommendRepository = notRecommendRepository;
        this.bookRepository = bookRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public NotRecommendResponse toggleNotRecommend(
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

        Optional<BookNotRecommend> existing =
                notRecommendRepository.findByUserIdAndBookId(
                        userId, bookId
                );

        boolean notRecommended;

        if (existing.isPresent()) {

            // 비추천 취소
            notRecommendRepository.delete(existing.get());
            notRecommended = false;

        } else {

            // 비추천 등록
            notRecommendRepository.save(
                    new BookNotRecommend(user, book)
            );
            notRecommended = true;
        }

        // 전체 비추천 수 조회
        long count =
                notRecommendRepository.countByBookId(bookId);

        // Book의 비추천 수 갱신
        book.setNotRecommend(Math.toIntExact(count));

        return new NotRecommendResponse(
                notRecommended, count
        );
    }

    @Transactional(readOnly = true)
    public NotRecommendResponse getNotRecommendStatus(
            Long userId, Long bookId
    ) {
        boolean notRecommended =
                notRecommendRepository.existsByUserIdAndBookId(
                        userId, bookId
                );

        long count =
                notRecommendRepository.countByBookId(bookId);

        return new NotRecommendResponse(
                notRecommended, count
        );
    }
}