package com.aivle.Bookapp.repository;

import com.aivle.Bookapp.domain.BookRecommend;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface BookRecommendRepository
        extends JpaRepository<BookRecommend, Long> {

    Optional<BookRecommend> findByUserIdAndBookId(
            Long userId, Long bookId
    );

    boolean existsByUserIdAndBookId(
            Long userId, Long bookId
    );

    long countByBookId(Long bookId);
}