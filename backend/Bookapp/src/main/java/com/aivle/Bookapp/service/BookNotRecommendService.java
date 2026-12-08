package com.aivle.Bookapp.service;

import com.aivle.Bookapp.domain.Book;
import com.aivle.Bookapp.domain.User;
import com.aivle.Bookapp.domain.BookNotRecommend;
import com.aivle.Bookapp.repository.BookRecommendRepository;
import com.aivle.Bookapp.repository.BookRepository;
import com.aivle.Bookapp.repository.UserRepository;
import com.aivle.Bookapp.repository.BookNotRecommendRepository;
import com.aivle.Bookapp.datatransfer.NotRecommendResponse;
import com.aivle.Bookapp.exception.BookNotFoundException;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class BookNotRecommendService {

    private final BookNotRecommendRepository notRecommendRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;
    private final BookRecommendRepository recommendRepository;

    @Transactional
    public NotRecommendResponse toggleNotRecommend(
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

        Optional<BookNotRecommend> existing =
                notRecommendRepository.findByUserIdAndBookId(
                        userId, bookId
                );

        boolean notRecommended;

        if (existing.isPresent()) {

            // 기존 비추천 취소
            notRecommendRepository.delete(existing.get());
            notRecommended = false;

        } else {

            // 기존 추천 기록이 있다면 삭제
            recommendRepository
                    .findByUserIdAndBookId(userId, bookId)
                    .ifPresent(recommendRepository::delete);

            // 비추천 등록
            notRecommendRepository.save(
                    new BookNotRecommend(user, book)
            );

            notRecommended = true;
        }

        // 현재 추천 상태 확인
        boolean recommended =
                recommendRepository.existsByUserIdAndBookId(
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

        return new NotRecommendResponse(
                recommended,
                recommendCount,
                notRecommended,
                notRecommendCount
        );
    }

    @Transactional(readOnly = true)
    public NotRecommendResponse getNotRecommendStatus(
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

        return new NotRecommendResponse(
                recommended,
                recommendCount,
                notRecommended,
                notRecommendCount
        );
    }
}