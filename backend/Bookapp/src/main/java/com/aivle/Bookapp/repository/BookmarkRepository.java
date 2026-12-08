package com.aivle.Bookapp.repository;

import com.aivle.Bookapp.domain.Bookmark;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookmarkRepository extends JpaRepository<Bookmark, Long> {
    List<Bookmark> findByUser(Long userId);
    boolean existsByUserAndBook(Long userId, Long bookId);
    void deleteByUserAndBook(Long userId, Long bookId);
}
