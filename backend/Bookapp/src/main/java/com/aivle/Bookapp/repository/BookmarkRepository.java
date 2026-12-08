package com.aivle.Bookapp.repository;

import com.aivle.Bookapp.domain.Bookmark;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookmarkRepository extends JpaRepository<Bookmark, Long> {
    List<Bookmark> findByUser_Id(Long userId);
    boolean existsByUser_idAndBook_id(Long userId, Long bookId);
    void deleteByUser_idAndBook_id(Long userId, Long bookId);
    List<Bookmark> findByBook_Id(Long bookId);   // ★
}
