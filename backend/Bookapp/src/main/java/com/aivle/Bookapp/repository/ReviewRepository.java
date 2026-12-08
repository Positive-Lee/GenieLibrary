package com.aivle.Bookapp.repository;

import com.aivle.Bookapp.domain.Review;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import org.springframework.data.jpa.repository.Query;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    List<Review> findByBook_Id(Long Id);
    @Query("SELECT r.book.id, COUNT(r) FROM Review r GROUP BY r.book.id")
    List<Object[]> countReviewsByBook();

}
