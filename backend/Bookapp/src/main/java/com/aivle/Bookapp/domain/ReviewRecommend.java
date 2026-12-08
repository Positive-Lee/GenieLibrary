package com.aivle.Bookapp.domain;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(
        name = "review_recommend",
        uniqueConstraints = {
                @UniqueConstraint(
                        columnNames = {"user_id", "review_id"}
                )
        }
)
@Getter
@Setter
@NoArgsConstructor
public class ReviewRecommend {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "review_id", nullable = false)
    private Review review;

    public ReviewRecommend(User user, Review review) {
        this.user = user;
        this.review = review;
    }
}