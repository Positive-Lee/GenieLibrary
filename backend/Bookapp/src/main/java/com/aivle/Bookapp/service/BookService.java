package com.aivle.Bookapp.service;

import com.aivle.Bookapp.domain.Book;
import com.aivle.Bookapp.domain.BookRecommend;
import com.aivle.Bookapp.domain.User;
import com.aivle.Bookapp.exception.BookNotFoundException;
import com.aivle.Bookapp.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BookService {
    private final BookRepository bookRepository;
    private final UserRepository userRepository;
    private final ReviewRepository reviewRepository;
    private final ReviewRecommendRepository reviewRecommendRepository;
    private final ReviewNotRecommendRepository reviewNotRecommendRepository;
    private final CoverImageService coverImageService;
    private final BookmarkRepository bookmarkRepository;
    private final BookRecommendRepository bookRecommendRepository;
    private final BookNotRecommendRepository bookNotRecommendRepository;

    // 도서 전체 조회
    @Transactional(readOnly = true)
    public List<Book> findAll() {
        return bookRepository.findAll();
    }

    // 도서 상세 조회
    @Transactional(readOnly = true)
    public Book findById(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new BookNotFoundException(id));
    }

    // 도서 등록
    @Transactional
    public Book create(Book book, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));

        book.setUser(user);

        String imagePath = coverImageService.save(book.getCoverImageUrl());
        book.setCoverImageUrl(imagePath);

        return bookRepository.save(book);
    }

    // 도서 부분 수정
    @Transactional
    public Book update(Long id, Book book, Long userId) {
        Book existing = findById(id);
        checkId(existing, userId);

        if (book.getTitle() != null) {
            existing.setTitle(book.getTitle());
        }

        if (book.getAuthor() != null) {
            existing.setAuthor(book.getAuthor());
        }

        if (book.getGenre() != null) {
            existing.setGenre(book.getGenre());
        }

        if (book.getContent() != null) {
            existing.setContent(book.getContent());
        }

        if (book.getCoverImageUrl() != null) {
            String imagePath = coverImageService.save(book.getCoverImageUrl());
            existing.setCoverImageUrl(imagePath);
        }

        return bookRepository.save(existing);
    }

    // 도서 삭제
    @Transactional
    public void delete(Long id, Long userId) {
        Book existing = findById(id);
        checkId(existing, userId);
        reviewRepository.deleteAll(reviewRepository.findByBook_Id(id));
        reviewRecommendRepository.deleteAll(reviewRecommendRepository.findByReview_Book_Id(id));
        reviewNotRecommendRepository.deleteAll(reviewNotRecommendRepository.findByReview_Book_Id(id));
        bookmarkRepository.deleteAll(bookmarkRepository.findByBook_Id(id));
        bookRecommendRepository.deleteAll(bookRecommendRepository.findByBook_Id(id));
        bookNotRecommendRepository.deleteAll(bookNotRecommendRepository.findByBook_Id(id));
        bookRepository.delete(existing);
    }

    // 도서 검색
    @Transactional(readOnly = true)
    public List<Book> search(String keyword) {
        return bookRepository.findByTitleContaining(keyword);
    }

    // 기존 도서 AI표지 저장


    // 도서 추천
    @Transactional
    public Book recommend(Long id) {
        Book existing = findById(id);

        existing.setRecommend(existing.getRecommend() + 1);

        return bookRepository.save(existing);
    }

    // 도서 비추천
    @Transactional
    public Book notRecommend(Long id) {
        Book existing = findById(id);

        existing.setNotRecommend(existing.getNotRecommend() + 1);

        return bookRepository.save(existing);
    }

    private void checkId(Book book, Long userId) {
        if (book.getUser() == null || !book.getUser().getId().equals(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "작성자만 수정/삭제할 수 있습니다.");
        }
    }
}
