package com.aivle.Bookapp.controller;

import com.aivle.Bookapp.datatransfer.NotRecommendResponse;
import com.aivle.Bookapp.datatransfer.RecommendResponse;
import com.aivle.Bookapp.domain.Book;
import com.aivle.Bookapp.service.BookNotRecommendService;
import com.aivle.Bookapp.service.BookRecommendService;
import com.aivle.Bookapp.service.BookService;
import com.aivle.Bookapp.service.TokenService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class BookController {

    private final BookService bookService;
    private final TokenService tokenService;
    private final BookRecommendService bookRecommendService;
    private final BookNotRecommendService bookNotRecommendService;

    // API-001 도서 전체 조회
    @GetMapping("/books")
    public List<Book> getAll() {
        return bookService.findAll();
    }

    // API-002 도서 상세 조회
    @GetMapping("/books/{id}")
    public Book getBook(@PathVariable Long id) {
        return bookService.findById(id);
    }

    // API-003 도서 등록
    @PostMapping("/books")
    public ResponseEntity<Book> createBook(@Valid @RequestBody Book book, @RequestHeader (value = "Authorization", required = false) String authorization) {
        Long userId = tokenService.validateToken(authorization);
        Book saved = bookService.create(book, userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // API-004 도서 부분 수정
    @PatchMapping("/books/{id}")
    public Book updateBook(@PathVariable Long id, @RequestBody Book book, @RequestHeader(value = "Authorization", required = false) String authorization) {
        Long userId = tokenService.validateToken(authorization);
        return bookService.update(id, book, userId);
    }

    // API-005 도서 삭제
    @DeleteMapping("/books/{id}")
    public ResponseEntity<Void> deleteBook(@PathVariable Long id, @RequestHeader(value = "Authorization", required = false) String authorization) {
        Long userId = tokenService.validateToken(authorization);
        bookService.delete(id, userId);
        return ResponseEntity.noContent().build();
    }

    // API-006 도서 검색
    @GetMapping(value = "/books", params = "title_like")
    public List<Book> searchBooks(@RequestParam("title_like") String keyword) {
        return bookService.search(keyword);
    }

    // API-008 도서 추천
    /*@PatchMapping("/books/{id}/recommend")
    public Book recommend(@PathVariable Long id) {
        return bookService.recommend(id);
    }*/
    @PostMapping("/books/{bookId}/recommend")
    public RecommendResponse toggleRecommend(
            @PathVariable Long bookId,
            @RequestHeader("Authorization") String authorization
    ) {
        // 토큰을 검증하고 로그인한 회원의 ID 추출
        Long userId = tokenService.validateToken(authorization);

        return bookRecommendService.toggleRecommend(
                userId, bookId
        );
    }

    @GetMapping("/books/{bookId}/recommend")
    public RecommendResponse getRecommendStatus(
            @PathVariable Long bookId,
            @RequestHeader("Authorization") String authorization
    ) {
        // 토큰을 검증하고 로그인한 회원의 ID 추출
        Long userId = tokenService.validateToken(authorization);

        return bookRecommendService.getRecommendStatus(
                userId, bookId
        );
    }

    // API-009 도서 비추천
    /*@PatchMapping("/books/{id}/not-recommend")
    public Book notRecommend(@PathVariable Long id) {
        return bookService.notRecommend(id);
    }*/
    @PostMapping("/books/{bookId}/not-recommend")
    public NotRecommendResponse toggleNotRecommend(
            @PathVariable Long bookId,
            @RequestHeader("Authorization") String authorization
    ) {
        // 토큰을 검증하고 로그인한 회원의 ID 추출
        Long userId = tokenService.validateToken(authorization);

        return bookNotRecommendService.toggleNotRecommend(
                userId, bookId
        );
    }

    @GetMapping("/books/{bookId}/not-recommend")
    public NotRecommendResponse getNotRecommendStatus(
            @PathVariable Long bookId,
            @RequestHeader("Authorization") String authorization
    ) {
        // 토큰을 검증하고 로그인한 회원의 ID 추출
        Long userId = tokenService.validateToken(authorization);

        return bookNotRecommendService.getNotRecommendStatus(
                userId, bookId
        );
    }

}


