package com.aivle.Bookapp.repository;

import com.aivle.Bookapp.domain.BookNotRecommend;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BookNotRecommendRepository
        extends JpaRepository<BookNotRecommend, Long> {

    Optional<BookNotRecommend> findByUserIdAndBookId(
            Long userId, Long bookId
    );

    boolean existsByUserIdAndBookId(
            Long userId, Long bookId
    );

    long countByBookId(Long bookId);


    List<BookNotRecommend> findByBook_Id(Long bookId);
}