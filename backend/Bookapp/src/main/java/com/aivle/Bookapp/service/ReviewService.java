package com.aivle.Bookapp.service;
import com.aivle.Bookapp.domain.Review;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import com.aivle.Bookapp.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.aivle.Bookapp.domain.Book;
import com.aivle.Bookapp.domain.User;
import com.aivle.Bookapp.repository.BookRepository;
import com.aivle.Bookapp.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;


@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public List<Review> findByBookId(Long bookId) {
        return reviewRepository.findByBook_Id(bookId);
    }
    // 리뷰 등록
    @Transactional
    public Review create(Long bookId, String content, Long userId) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "도서를 찾을 수 없습니다."));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "회원을 찾을 수 없습니다."));

        Review review = new Review();
        review.setBook(book);
        review.setUser(user);
        review.setContent(content);

        return reviewRepository.save(review);
    }
}