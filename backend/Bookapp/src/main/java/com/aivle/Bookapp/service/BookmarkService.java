package com.aivle.Bookapp.service;

import com.aivle.Bookapp.domain.Book;
import com.aivle.Bookapp.domain.Bookmark;
import com.aivle.Bookapp.repository.BookRepository;
import com.aivle.Bookapp.repository.BookmarkRepository;
import com.aivle.Bookapp.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class BookmarkService {
    private final BookmarkRepository bookmarkRepository;
    private final UserRepository userRepository;
    private final BookRepository bookRepository;
    private final TokenService tokenService;

    // 북마크 추가
    public void add(String authorization, Long bookId){
        Long userId = tokenService.validateToken(authorization);

        if(bookmarkRepository.existsByUser_idAndBook_id(userId, bookId)){
            return;
        }

        Bookmark bookmark = new Bookmark();

        bookmark.setUser(userRepository.findById(userId)
                .orElseThrow());
        bookmark.setBook(bookRepository.findById(bookId)
                .orElseThrow());
        bookmarkRepository.save(bookmark);
    }

    // 북마크 삭제
    public void delete(String authorization, Long bookId){
        Long userId = tokenService.validateToken(authorization);

        bookmarkRepository.deleteByUser_idAndBook_id(userId, bookId);
    }

    // 북마크 목록 조회
    @Transactional(readOnly = true)
    public List<Book> findAll(String authorization) {
        Long userId = tokenService.validateToken(authorization);

        return bookmarkRepository.findByUser_Id(userId)
                .stream()
                .map(Bookmark::getBook)
                .toList();
    }
}
