package com.aivle.Bookapp.controller;

import com.aivle.Bookapp.domain.Book;
import com.aivle.Bookapp.service.BookmarkService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/bookmarks")
public class BookmarkController {
    private final BookmarkService bookmarkService;

    // 북마크 목록 조회
    @GetMapping
    public List<Book> findAll(@RequestHeader("Authorization") String authorization){
        return bookmarkService.findAll(authorization);
    }

    // 북마크 추가
    @PostMapping("/{bookId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void add(@RequestHeader("Authorization") String authorization, @PathVariable("bookId") Long book_id){
        bookmarkService.add(authorization, book_id);
    }

    // 북마크 삭제
    @DeleteMapping("/{bookId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@RequestHeader("Authorization") String authorization, @PathVariable("bookId") Long bookId){
        bookmarkService.delete(authorization, bookId);
    }

}
