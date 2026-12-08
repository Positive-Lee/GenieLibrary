import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getReviews, createReview, deleteReview, updateReview, toggleReviewRecommend, toggleReviewNotRecommend, getReviewRecommendStatus } from "./review";

function BookReview({ bookId, user }) {
    const navigate = useNavigate();

    const [reviews, setReviews] = useState([]);
    const [content, setContent] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editContent, setEditContent] = useState("");
    const [reviewVotes, setReviewVotes] = useState({});

    const [voteLoading, setVoteLoading] = useState({});
    const pendingVotes = useRef(new Set());
    const requestVersion = useRef(0);

    // 리뷰 조회
    /*useEffect(() => {
        async function fetchReviews() {
            try {
                const data = await getReviews(bookId);
                setReviews(data);
            } catch (error) {
                console.error(error);
            }
        }

        fetchReviews();
    }, [bookId]);*/
    // 리뷰 조회 및 추천·비추천 상태 조회
    useEffect(() => {
        let cancelled = false;

        requestVersion.current += 1;
        pendingVotes.current.clear();

        setReviews([]);
        setReviewVotes({});
        setVoteLoading({});

        async function fetchReviews() {
            try {
                // 전체 리뷰 조회
                const data = await getReviews(bookId);

                if (cancelled) return;

                setReviews(data);

                // 비로그인 상태라면 리뷰 목록만 조회
                if (!user) return;

                // 리뷰별 추천·비추천 상태 조회
                const voteResults = await Promise.all(
                    data.map(async review => {
                        try {
                            const status =
                                await getReviewRecommendStatus(review.id);

                            return {
                                reviewId: review.id,
                                ...status
                            };
                        } catch (error) {
                            console.error("추천 상태 조회 실패:", error);
                            return null;
                        }
                    })
                );

                if (cancelled) return;

                const votes = {};
                const statuses = {};

                voteResults.forEach(result => {
                    if (!result) return;

                    votes[result.reviewId] = {
                        recommended: result.recommended,
                        notRecommended: result.notRecommended
                    };

                    statuses[result.reviewId] = result;
                });

                setReviewVotes(votes);

                // 서버의 최신 추천·비추천 개수 반영
                setReviews(prev =>
                    prev.map(review => {
                        const status = statuses[review.id];

                        return status
                            ? {
                                ...review,
                                recommend: status.recommend,
                                notRecommend: status.notRecommend
                            }
                            : review;
                    })
                );

            } catch (error) {
                console.error("리뷰 조회 실패:", error);
            }
        }

        fetchReviews();

        return () => {
            cancelled = true;
            requestVersion.current += 1;
        };

    }, [bookId, user?.id]);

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

            // 새로 등록한 리뷰의 추천·비추천 상태 초기화
            setReviewVotes(prev => ({
                ...prev,
                [newReview.id]: {
                    recommended: false,
                    notRecommended: false
                }
            }));

            setContent("");
        } catch (error) {
            alert("리뷰 등록 실패");
            console.error(error);
        }
    }

    // 리뷰 삭제
    async function handleDelete(reviewId) {
        if (pendingVotes.current.has(reviewId)) return;
        if (!window.confirm("정말 이 리뷰를 삭제하시겠습니까?")) return;

        try {
            await deleteReview(reviewId);

            setReviews(prev =>
                prev.filter(review => review.id !== reviewId)
            );

            // 삭제된 리뷰의 추천·비추천 상태 제거
            setReviewVotes(prev => {
                const updatedVotes = { ...prev };

                delete updatedVotes[reviewId];

                return updatedVotes;
            });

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
        if (pendingVotes.current.has(reviewId)) return;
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

    /*// 리뷰 추천 및 취소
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
    }*/
    // 리뷰 추천·비추천 등록 및 취소
    async function handleReviewVote(reviewId, type) {

        // 로그인 여부 확인
        if (!user) {
            alert("로그인 후 이용할 수 있습니다.");
            navigate("/login");
            return;
        }

        // 중복 요청 방지
        if (pendingVotes.current.has(reviewId)) return;

        const version = requestVersion.current;

        pendingVotes.current.add(reviewId);

        setVoteLoading(prev => ({
            ...prev,
            [reviewId]: true
        }));

        try {
            let data;

            // 추천 버튼
            if (type === "recommend") {
                data = await toggleReviewRecommend(reviewId);
            }

            // 비추천 버튼
            else if (type === "notRecommend") {
                data = await toggleReviewNotRecommend(reviewId);
            } else {
                return;
            }

            if (version !== requestVersion.current) return;

            // 현재 회원의 추천·비추천 상태 갱신
            setReviewVotes(prev => ({
                ...prev,
                [reviewId]: {
                    recommended: data.recommended,
                    notRecommended: data.notRecommended
                }
            }));

            // 해당 리뷰의 추천·비추천 개수 갱신
            setReviews(prev =>
                prev.map(review =>
                    review.id === reviewId
                        ? {
                            ...review,
                            recommend: data.recommend,
                            notRecommend: data.notRecommend
                        }
                        : review
                )
            );

        } catch (error) {
            if (version === requestVersion.current) {
                console.error("리뷰 추천·비추천 오류:", error);
                alert("리뷰 추천·비추천 처리에 실패했습니다.");
            }

        } finally {
            if (version === requestVersion.current) {
                pendingVotes.current.delete(reviewId);

                setVoteLoading(prev => ({
                    ...prev,
                    [reviewId]: false
                }));
            }
        }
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

                {/*{reviews.map(review => {
                    const voteKey = `${user?.id}:${bookId}:${review.id}`;
                    const isRecommended = Boolean(reviewVotes[voteKey]);
                    const isEditing = editingId === review.id;
                    const isAuthor =
                        user && String(review.userId) === String(user.id);*/}
                {reviews.map(review => {

                    const isRecommended =
                        reviewVotes[review.id]?.recommended ?? false;

                    const isNotRecommended =
                        reviewVotes[review.id]?.notRecommended ?? false;

                    const isVoteLoading =
                        voteLoading[review.id] ?? false;

                    const isVoteReady =
                        !user || reviewVotes[review.id] !== undefined;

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

                                    {/*<button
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
                                    </button>*/}
                                    {/* 리뷰 추천 버튼 */}
                                    <button
                                        type="button"
                                        className="review-recommend-btn"
                                        aria-label="리뷰 추천"
                                        aria-pressed={isRecommended}
                                        disabled={isVoteLoading || !isVoteReady}
                                        onClick={() =>
                                            handleReviewVote(review.id, "recommend")
                                        }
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
                                            style={{
                                                verticalAlign: "-3px",
                                                marginRight: "4px"
                                            }}
                                        >
                                            <path d="M7 10v12" />
                                            <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
                                        </svg>

                                        {review.recommend ?? 0}
                                    </button>

                                    {/* 리뷰 비추천 버튼 */}
                                    <button
                                        type="button"
                                        className="review-recommend-btn"
                                        aria-label="리뷰 비추천"
                                        aria-pressed={isNotRecommended}
                                        disabled={isVoteLoading || !isVoteReady}
                                        onClick={() =>
                                            handleReviewVote(review.id, "notRecommend")
                                        }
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
                                            style={{
                                                verticalAlign: "-3px",
                                                marginRight: "4px",
                                                transform: "rotate(180deg)"
                                            }}
                                        >
                                            <path d="M7 10v12" />
                                            <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
                                        </svg>

                                        {review.notRecommend ?? 0}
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