import './BookContent.css';
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBook, deleteBook } from "../components/books";
import BookReview from '../components/BookReview';


function BookContent({user}) {
  const {id} = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function handleDelete() {
    if (!user) {
      alert("로그인 후 이용할 수 있습니다.");
      navigate("/login");
      return;
    }
    if (!window.confirm("정말 삭제하시겠습니다?")) return;
    
    try {
        await deleteBook(id);
        navigate("/");
      } catch(error) {
        if (error.message === "403") {
        alert("작성자만 삭제할 수 있습니다.");
        } else {
        alert("삭제에 실패했습니다.");
        }
      }
    }

    async function handleVote(type) {
      if (!book) return;

      if (!user) {
          alert("로그인 후 이용할 수 있습니다.");
          navigate("/login");
          return;
        }

      try {
          const path = type === "recommend" ? "recommend" : "not-recommend";
          const res = await fetch(`http://localhost:8080/books/${id}/${path}`, {
          method: "PATCH",
        });

        if (!res.ok) {
          const message = await res.text();
          console.error("PATCH 실패:", res.status, message);
          throw new Error("추천·비추천 저장 실패");
        }

        const updatedBook = await res.json();
        setBook(updatedBook);
      } catch (error) {
        console.error(error);
        alert("추천·비추천 저장에 실패했습니다.");
      }
    }
    
  useEffect(() => {
    async function fetchBook() {
      try {
        setLoading(true);
        setError(null);

        const data = await getBook(id);
        setBook(data);
      } catch(error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchBook();
  }, [id]);

  if (loading) return <p>도서 정보를 불러오는 중</p>
  if (error) return <p>오류: {error}</p>
  if (!book) return <p>도서를 찾을 수 없습니다.</p>;

    return (
        <section className="book-content">
            <div className="book-detail">
        {book.coverImageUrl && (
          <img
            src={book.coverImageUrl}
            alt={`${book.title} 표지`}
            className="book-cover"
          />
        )}

        <h3>{book.title}</h3>
        <p>저자: {book.author}</p>

        <div className="book-description">
          <h4>도서 소개</h4>
          <p>{book.content}</p>
        </div>

        <div className="book-votes">
          <button onClick={() => handleVote("recommend")}>
            👍 추천 {book.recommend ?? 0}
          </button>

          <button onClick={() => handleVote("notRecommend")}>
            👎 비추천 {book.notRecommend ?? 0}
          </button>
        </div>

        <div className="book-actions">
          {user && user.id === book.user?.id && (
            <button onClick={() => navigate(`/books/${id}/edit`)}>수정</button>
          )}
          {user && user.id === book.user?.id && (
            <button onClick={handleDelete}>삭제</button>
          )}
        </div>
        <BookReview bookId={id} user={user} />
      </div>
        </section>
    );
}

export default BookContent;