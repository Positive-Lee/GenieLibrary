import './BookContent.css';
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBook, deleteBook, toggleRecommend, getRecommendStatus, toggleNotRecommend, getNotRecommendStatus } from "../components/books";
import BookReview from '../components/BookReview';
import {getBookmarks, addBookmark, deleteBookmark} from "../components/bookmark";


function BookContent({user}) {
  const {id} = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [recommended, setRecommended] = useState(false);
  const [recommendLoading, setRecommendLoading] = useState(false);
  const [recommendReady, setRecommendReady] = useState(false);

  const [notRecommended, setNotRecommended] = useState(false);
  const [notRecommendReady, setNotRecommendReady] = useState(false);

  const [bookmarked, setBookmarked] = useState(false);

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

    /*async function handleVote(type) {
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
    }*/

    async function handleVote(type) {
        if (!book) return;

        if (!user) {
            alert("로그인 후 이용할 수 있습니다.");
            navigate("/login");
            return;
        }

        if (recommendLoading) return;

        if (type === "recommend" && !recommendReady) return;

        if (type === "notRecommend" && !notRecommendReady) return;

        try {
            setRecommendLoading(true);

            if (type === "recommend") {

                // 추천 등록 및 취소
                const data = await toggleRecommend(id);

                setRecommended(data.recommended);

                setBook(prev => ({
                    ...prev,
                    recommend: data.recommend
                }));

            } else {

                // 비추천 등록 및 취소
                const data = await toggleNotRecommend(id);

                setNotRecommended(data.notRecommended);

                setBook(prev => ({
                    ...prev,
                    notRecommend: data.notRecommend
                }));
            }

        } catch (error) {
            console.error(error);
            alert("추천·비추천 저장에 실패했습니다.");

        } finally {
            setRecommendLoading(false);
        }
    }
    
  /*useEffect(() => {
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
  }, [id]);*/

    useEffect(() => {
        let cancelled = false;

        async function fetchBook() {
            try {
                setLoading(true);
                setError(null);

                // 추천 상태 초기화
                setRecommended(false);
                setRecommendReady(false);

                // 비추천 상태 초기화
                setNotRecommended(false);
                setNotRecommendReady(false);

                // 도서 정보 조회
                const data = await getBook(id);

                if (cancelled) return;

                setBook(data);

                if (user && data) {

                    // 추천 상태 조회
                    try {
                        const status = await getRecommendStatus(id);

                        if (cancelled) return;

                        setRecommended(status.recommended);

                        setBook(prev => ({
                            ...prev,
                            recommend: status.recommend
                        }));

                        setRecommendReady(true);

                    } catch (error) {
                        console.error("추천 상태 조회 실패:", error);
                    }

                    // 비추천 상태 조회
                    try {
                        const status = await getNotRecommendStatus(id);

                        if (cancelled) return;

                        setNotRecommended(status.notRecommended);

                        setBook(prev => ({
                            ...prev,
                            notRecommend: status.notRecommend
                        }));

                        setNotRecommendReady(true);

                    } catch (error) {
                        console.error("비추천 상태 조회 실패:", error);
                    }
                }

            } catch (error) {
                if (!cancelled) setError(error.message);

            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        fetchBook();

        return () => {
            cancelled = true;
        };

    }, [id, user]);

    useEffect(() => {
      setBookmarked(false);

      if (!user) return;

      getBookmarks()
      .then(data => {
        setBookmarked(
          data.some(book => book.id === Number(id))
        );
      })
      .catch(console.error);
    }, [id, user]);

    async function handleBookmark() {
      if(!user){
        alert("로그인 후 이용할 수 있습니다.");
        navigate("/login");
        return;
      }

      try {
        if(bookmarked) {
          await deleteBookmark(id);
        } else{
          await addBookmark(id);
        }

        setBookmarked(prev => !prev);
      } catch(error) {
        alert(error.message);
      }
    }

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

        {/*<div className="book-votes">
          <button onClick={() => handleVote("recommend")}>
            👍 추천 {book.recommend ?? 0}
          </button>

          <button onClick={() => handleVote("notRecommend")}>
            👎 비추천 {book.notRecommend ?? 0}
          </button>
        </div>*/}

        <div className="book-votes">

            <button
                onClick={() => handleVote("recommend")}
                disabled={
                    recommendLoading ||
                    (!!user && !recommendReady)
                }
            >
                👍 {recommended ? "추천 취소" : "추천"}
                {" "}{book.recommend ?? 0}
            </button>

            <button
                onClick={() => handleVote("notRecommend")}
                disabled={
                    recommendLoading ||
                    (!!user && !notRecommendReady)
                }
            >
                👎 {notRecommended ? "비추천 취소" : "비추천"}
                {" "}{book.notRecommend ?? 0}
            </button>
            <button onClick={handleBookmark}> {bookmarked ? "북마크 해제" : "북마크"}</button>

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