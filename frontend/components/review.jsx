const API_URL = "http://localhost:8080/reviews";

// 리뷰 조회
export async function getReviews(bookId) {
    const response = await fetch(
        `${API_URL}?bookId=${encodeURIComponent(bookId)}`
    );

    if (!response.ok) throw new Error("리뷰 조회 실패");

    return await response.json();
}

// 리뷰 등록
export async function createReview(review) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(review)
    });

    if (!response.ok) throw new Error("리뷰 등록 실패");

    return await response.json();
}