import { useState, useEffect } from "react";
import { getReviews, createReview, deleteReview, updateReview  } from "./review";

function BookReview({ bookId, user }) {
    const [reviews, setReviews] = useState([]);
    const [content, setContent] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editContent, setEditContent] = useState("");

    // 리뷰 조회
    useEffect(() => {
        async function fetchReviews() {
            try {
                const data = await getReviews(bookId);
                setReviews(data);
            } catch (error) {
                console.error(error);
            }
        }

        fetchReviews();
    }, [bookId]);

    // 리뷰 등록
    async function handleSubmit(e) {
        e.preventDefault();

        if (!user) {
            return;
        }

        if (!content.trim()) {
            alert("리뷰 내용을 입력해주세요.");
            return;
        }

        try {
            const newReview = await createReview({
                bookId: Number(bookId),
                content: content.trim()
            });

            setReviews(prev => [newReview, ...prev]);
            setContent("");
        } catch (error) {
            alert("리뷰 등록 실패");
            console.error(error);
        }
    }
    // 리뷰 삭제
    async function handleDelete(reviewId) {
        const confirmed = window.confirm(
            "정말 이 리뷰를 삭제하시겠습니까?"
        );

        if (!confirmed) return;

        try {
            await deleteReview(reviewId);

            // 삭제된 리뷰를 화면 목록에서도 제거
            setReviews(prev =>
                prev.filter(review => review.id !== reviewId)
            );

            alert("리뷰가 삭제되었습니다.");
        } catch (error) {
            console.error("리뷰 삭제 오류:", error);
            alert("리뷰 삭제에 실패했습니다.");
        }
    }
    // 리뷰 수정 시작
    function handleEdit(review) {
        setEditingId(review.id);
        setEditContent(review.content);
    }

    // 리뷰 수정 취소
    function handleCancelEdit() {
        setEditingId(null);
        setEditContent("");
    }

    // 리뷰 수정 저장
    async function handleSaveEdit(reviewId) {
        if (!editContent.trim()) {
            alert("리뷰 내용을 입력해주세요.");
            return;
        }

        try {
            const updatedReview = await updateReview(reviewId, editContent);

            setReviews(prev =>
                prev.map(review =>
                    review.id === reviewId ? updatedReview : review
                )
            );

            setEditingId(null);
            setEditContent("");

            alert("리뷰가 수정되었습니다.");
        } catch (error) {
            console.error("리뷰 수정 오류:", error);
            alert("리뷰 수정에 실패했습니다.");
        }
    }

    return (
        <section className="book-review">
            <h2>리뷰 ({reviews.length})</h2>

            {/* 로그인한 회원만 리뷰 작성 가능 */}
            {user && (
                <form
                    className="review-form"
                    onSubmit={handleSubmit}
                >
                    <div className="review-author">
                        작성자: <strong>{user.nickname}</strong>
                    </div>

                    <textarea
                        value={content}
                        onChange={e => setContent(e.target.value)}
                        placeholder="리뷰를 작성해주세요."
                        rows={4}
                        required
                    />

                    <button type="submit">
                        리뷰 등록
                    </button>
                </form>
            )}

            {/* 리뷰 목록은 누구나 조회 가능 */}
            <div className="review-list">
                {reviews.length === 0 && (
                    <p className="empty-review">
                        아직 작성된 리뷰가 없습니다.
                    </p>
                )}

                {reviews.map(review => (
                    <article
                        className="review-item"
                        key={review.id}
                    >
                        <div className="review-header">
                            <strong>
                                {review.nickname ?? review.author}
                            </strong>

                            <span>
                                {new Date(
                                    review.createdAt
                                ).toLocaleDateString("ko-KR")}
                            </span>
                        </div>

                        {editingId === review.id ? (
                            <div className="review-edit-form">
                                <textarea
                                    value={editContent}
                                    onChange={e => setEditContent(e.target.value)}
                                    rows={4}
                                />

                                <div className="review-actions">
                                    <button
                                        type="button"
                                        className="review-edit-btn"
                                        onClick={() => handleSaveEdit(review.id)}
                                    >
                                        저장
                                    </button>

                                    <button
                                        type="button"
                                        className="review-delete-btn"
                                        onClick={handleCancelEdit}
                                    >
                                        취소
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <p>{review.content}</p>
                        )}

                        {user &&
                            String(review.userId) === String(user.id) &&
                            editingId !== review.id && (
                                <div className="review-actions">
                                    <button
                                        type="button"
                                        className="review-edit-btn"
                                        onClick={() => handleEdit(review)}
                                    >
                                        수정
                                    </button>

                                    <button
                                        type="button"
                                        className="review-delete-btn"
                                        onClick={() => handleDelete(review.id)}
                                    >
                                        삭제
                                    </button>
                                </div>
                            )
                        }
                    </article>
                ))}
            </div>
        </section>
    );
}

export default BookReview;