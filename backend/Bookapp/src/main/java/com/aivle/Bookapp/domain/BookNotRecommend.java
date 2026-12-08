package com.aivle.Bookapp.domain;

import jakarta.persistence.*;

@Entity
@Table(
        name = "book_not_recommend",
        uniqueConstraints = {
                @UniqueConstraint(
                        columnNames = {"user_id", "book_id"}
                )
        }
)
public class BookNotRecommend {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "book_id", nullable = false)
    private Book book;

    protected BookNotRecommend() {
    }

    public BookNotRecommend(User user, Book book) {
        this.user = user;
        this.book = book;
    }

    public Long getId() {
        return id;
    }

    public User getUser() {
        return user;
    }

    public Book getBook() {
        return book;
    }
}