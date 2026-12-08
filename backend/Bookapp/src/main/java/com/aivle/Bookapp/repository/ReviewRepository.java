package com.aivle.Bookapp.repository;

import com.aivle.Bookapp.domain.Review;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    List<Review> findByBook_Id(Long Id);
    @Query("SELECT r.book.id, COUNT(r) FROM Review r GROUP BY r.book.id")
    List<Object[]> countReviewsByBook();

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT r FROM Review r WHERE r.id = :id")
    Optional<Review> findByIdForUpdate(@Param("id") Long id);

}
