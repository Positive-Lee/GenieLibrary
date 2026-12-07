package com.aivle.Bookapp.service;

import com.aivle.Bookapp.domain.Book;
import com.aivle.Bookapp.exception.BookNotFoundException;
import com.aivle.Bookapp.repository.BookRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BookService {
    private final BookRepository bookRepository;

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
    public Book create(Book book) {
        return bookRepository.save(book);
    }

    // 도서 부분 수정
    @Transactional
    public Book update(Long id, Book book) {
        Book existing = findById(id);

        if (book.getTitle() != null) {
            existing.setTitle(book.getTitle());
        }

        if (book.getAuthor() != null) {
            existing.setAuthor(book.getAuthor());
        }

        if (book.getContent() != null) {
            existing.setContent(book.getContent());
        }

        if (book.getCoverImageUrl() != null) {
            existing.setCoverImageUrl(book.getCoverImageUrl());
        }

        return bookRepository.save(existing);
    }

    // 도서 삭제
    @Transactional
    public void delete(Long id) {
        if (!bookRepository.existsById(id)) {
            throw new BookNotFoundException(id);
        }
        bookRepository.deleteById(id);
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
}
