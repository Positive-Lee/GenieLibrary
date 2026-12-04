package com.aivle.Bookapp.exception;

public class BookNotFoundException extends RuntimeException {
    public BookNotFoundException(Long id) {
        super("Book Not Found: " + id);
    }
}
