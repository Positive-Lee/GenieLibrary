import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getReviews, createReview, deleteReview, updateReview } from "./review";

function BookReview({ bookId, user }) {
    const navigate = useNavigate();

    const [reviews, setReviews] = useState([]);
    const [content, setContent] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editContent, setEditContent] = useState("");
    const [reviewVotes, setReviewVotes] = useState({});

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

        if (!user) return;

        if (!content.trim()) {
            alert("리뷰 내용을 입력해주세요.");
            return;
        }

        try {
            const newReview = await createReview({
                bookId: Number(bookId),
                content: content.trim(),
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
        if (!window.confirm("정말 이 리뷰를 삭제하시겠습니까?")) return;

        try {
            await deleteReview(reviewId);
            setReviews(prev => prev.filter(review => review.id !== reviewId));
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

    // 리뷰 추천 및 취소
    function handleReviewRecommend(voteKey) {
        if (!user) {
            alert("로그인 후 리뷰를 추천할 수 있습니다.");
            navigate("/login");
            return;
        }

        setReviewVotes(prev => ({
            ...prev,
            [voteKey]: !prev[voteKey],
        }));
    }

    return (
        <section className="book-review">
            <h2>리뷰 ({reviews.length})</h2>

            {user && (
                <form className="review-form" onSubmit={handleSubmit}>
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

                    <button type="submit">리뷰 등록</button>
                </form>
            )}

            <div className="review-list">
                {reviews.length === 0 && (
                    <p className="empty-review">
                        아직 작성된 리뷰가 없습니다.
                    </p>
                )}

                {reviews.map(review => {
                    const voteKey = `${user?.id}:${bookId}:${review.id}`;
                    const isRecommended = Boolean(reviewVotes[voteKey]);
                    const isEditing = editingId === review.id;
                    const isAuthor =
                        user && String(review.userId) === String(user.id);

                    return (
                        <article className="review-item" key={review.id}>
                            <div className="review-header">
                                <strong>{review.nickname ?? review.author}</strong>
                                <span>
                                    {new Date(review.createdAt).toLocaleDateString("ko-KR")}
                                </span>
                            </div>

                            {isEditing ? (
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
                                <>
                                    <p>{review.content}</p>

                                    <button
                                        type="button"
                                        className="review-recommend-btn"
                                        aria-label="리뷰 추천"
                                        aria-pressed={isRecommended}
                                        onClick={() => handleReviewRecommend(voteKey)}
                                    >
                                        <svg
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.7"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true"
                                            style={{ verticalAlign: "-3px", marginRight: "4px" }}
                                        >
                                            <path d="M7 10v12" />
                                            <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
                                        </svg>
                                        {isRecommended ? 1 : 0}
                                    </button>

                                    {isAuthor && (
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
                                    )}
                                </>
                            )}
                        </article>
                    );
                })}
            </div>
        </section>
    );
}

export default BookReview;