import "./MyPage.css";
import { useState, useEffect } from "react";
import { updateUser, deleteUser } from "../components/auth";
import { getBookmarks, deleteBookmark } from "../components/bookmark";
import { Link } from "react-router-dom";

function MyPage({ user, onUpdate, onLogout }) {
    const [form, setForm] = useState({
        name: user.name,
        nickname: user.nickname,
        email: user.email,
        currentPw: "",
        pw: ""
    });

    const [bookmarks, setBookmarks] = useState([]);
    const [bookmarksLoading, setBookmarksLoading] = useState(true);
    const [bookmarkError, setBookmarkError] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(null);

    // 입력값 변경
    const handleChange = (e) => {
        setForm(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    // 회원 정보 수정
    const handleUpdate = async (e) => {
        e.preventDefault();
        setError("");

        if (loading) return;

        const data = {};

        for (const field of ["name", "nickname"]) {
            if (form[field] !== user[field]) {
                data[field] = form[field];
            }
        }

        if (Object.keys(data).length === 0) {
            setError("변경된 정보가 없습니다.");
            return;
        }

        setLoading("update");

        try {
            await updateUser(data);

            alert("회원 정보가 업데이트되었습니다.");

            onUpdate({
                ...user,
                name: form.name,
                nickname: form.nickname
            });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(null);
        }
    };

    // 비밀번호 변경
    const handlePasswordUpdate = async (e) => {
        e.preventDefault();
        setError("");

        if (loading) return;

        if (!form.currentPw || !form.pw) {
            setError("현재 비밀번호와 새 비밀번호를 입력해주세요.");
            return;
        }

        if (form.currentPw === form.pw) {
            setError("현재 비밀번호와 다른 비밀번호를 입력해주세요.");
            return;
        }

        setLoading("password");

        try {
            await updateUser({
                currentPw: form.currentPw,
                pw: form.pw
            });

            alert("비밀번호가 변경되었습니다. 다시 로그인해주세요.");
            onLogout();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(null);
        }
    };

    // 회원 탈퇴
    const handleDelete = async () => {
        setError("");

        if (loading) return;

        if (!form.currentPw) {
            setError("회원 탈퇴를 위해 현재 비밀번호를 입력해주세요.");
            return;
        }

        if (!window.confirm("정말 탈퇴하시겠습니까?")) {
            return;
        }

        setLoading("delete");

        try {
            await deleteUser(form.currentPw);

            alert("회원탈퇴가 완료되었습니다.");
            onLogout();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(null);
        }
    };

    // 북마크 목록 조회
    useEffect(() => {
        let active = true;

        setBookmarksLoading(true);
        setBookmarkError("");

        getBookmarks()
            .then(data => {
                if (active) setBookmarks(data);
            })
            .catch(err => {
                if (active) setBookmarkError(err.message);
            })
            .finally(() => {
                if (active) setBookmarksLoading(false);
            });

        return () => {
            active = false;
        };
    }, [user.id]);

    // 북마크 해제
    async function handleRemoveBookmark(bookId) {
        setBookmarkError("");

        try {
            await deleteBookmark(bookId);

            setBookmarks(prev =>
                prev.filter(book => book.id !== bookId)
            );
        } catch (err) {
            setBookmarkError(err.message);
        }
    }

    return (
        <div className="mypage">

            {/* 페이지 제목 */}
            <header className="mypage-header">
                <span className="mypage-eyebrow">
                    MY LIBRARY
                </span>

                <h1>마이페이지</h1>

                <p>
                    회원 정보와 나만의 도서 컬렉션을 관리하세요.
                </p>
            </header>

            <div className="mypage-layout">

                {/* 왼쪽 회원 정보 영역 */}
                <div className="mypage-account">

                    {/* 프로필 카드 */}
                    <section className="mypage-profile">

                        <div className="mypage-avatar">
                            {(user.nickname || user.name || "G")
                                .charAt(0)}
                        </div>

                        <div className="mypage-profile-info">
                            <h2>
                                {user.nickname || user.name}님
                            </h2>

                            <p>Genie Library 회원</p>
                        </div>

                    </section>

                    {/* 회원 정보 수정 카드 */}
                    <section className="mypage-card">

                        <h2>회원 정보</h2>

                        <form onSubmit={handleUpdate}>

                            <div className="mypage-field">
                                <label htmlFor="mypage-name">
                                    이름
                                </label>

                                <input
                                    id="mypage-name"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mypage-field">
                                <label htmlFor="mypage-nickname">
                                    닉네임
                                </label>

                                <input
                                    id="mypage-nickname"
                                    name="nickname"
                                    value={form.nickname}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="mypage-btn-primary"
                                disabled={loading !== null}
                            >
                                {loading === "update"
                                    ? "수정 중..."
                                    : "회원 정보 수정"}
                            </button>

                        </form>
                    </section>

                    {/* 비밀번호 변경 카드 */}
                    <section className="mypage-card">

                        <h2>비밀번호 변경</h2>

                        <form onSubmit={handlePasswordUpdate}>

                            <div className="mypage-field">
                                <label htmlFor="mypage-current-pw">
                                    현재 비밀번호
                                </label>

                                <input
                                    id="mypage-current-pw"
                                    type="password"
                                    name="currentPw"
                                    value={form.currentPw}
                                    onChange={handleChange}
                                    placeholder="현재 비밀번호를 입력하세요"
                                    autoComplete="current-password"
                                />
                            </div>

                            <div className="mypage-field">
                                <label htmlFor="mypage-new-pw">
                                    새 비밀번호
                                </label>

                                <input
                                    id="mypage-new-pw"
                                    type="password"
                                    name="pw"
                                    value={form.pw}
                                    onChange={handleChange}
                                    placeholder="새 비밀번호를 입력하세요"
                                    autoComplete="new-password"
                                />
                            </div>

                            <button
                                type="submit"
                                className="mypage-btn-secondary"
                                disabled={loading !== null}
                            >
                                {loading === "password"
                                    ? "변경 중..."
                                    : "비밀번호 변경"}
                            </button>

                        </form>
                    </section>

                    {/* 오류 메시지 */}
                    {error && (
                        <p className="mypage-error" role="alert">
                            {error}
                        </p>
                    )}

                    {/* 회원 탈퇴 */}
                    <div className="mypage-withdraw">

                        <button
                            type="button"
                            className="mypage-btn-withdraw"
                            onClick={handleDelete}
                            disabled={loading !== null}
                        >
                            {loading === "delete"
                                ? "처리 중..."
                                : "회원 탈퇴"}
                        </button>

                    </div>

                </div>

                {/* 오른쪽 북마크 영역 */}
                <section className="bookmarks mypage-card">

                    <div className="mypage-bookmark-header">

                        <div className="mypage-bookmark-heading">
                            <h2>나의 북마크</h2>

                            <span className="mypage-bookmark-count">
                                {bookmarksLoading
                                    ? "조회 중"
                                    : `${bookmarks.length}권`}
                            </span>
                        </div>

                        <p>
                            다시 읽고 싶은 도서를 모아보세요.
                        </p>

                    </div>

                    {bookmarkError && (
                        <p className="mypage-error" role="alert">
                            {bookmarkError}
                        </p>
                    )}

                    {/* 북마크 로딩 */}
                    {bookmarksLoading && (
                        <div className="mypage-empty">
                            <p>북마크를 불러오는 중입니다.</p>
                        </div>
                    )}

                    {/* 북마크가 없는 경우 */}
                    {!bookmarksLoading &&
                        !bookmarkError &&
                        bookmarks.length === 0 && (

                            <div className="mypage-empty">

                                <div className="mypage-empty-icon">
                                    <svg
                                        width="34"
                                        height="34"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="M6 4h12v17l-6-4-6 4z" />
                                    </svg>
                                </div>

                                <h3>
                                    아직 북마크한 도서가 없어요
                                </h3>

                                <p>
                                    마음에 드는 도서를 저장해 보세요.
                                </p>

                                <Link
                                    to="/"
                                    className="mypage-browse-btn"
                                >
                                    도서 둘러보기
                                    <span aria-hidden="true">→</span>
                                </Link>

                            </div>
                        )}

                    {/* 북마크 도서 목록 */}
                    {!bookmarksLoading && (
                        <div className="mypage-bookmark-list">

                            {bookmarks.map(book => (

                                <div
                                    className="bookmark-row"
                                    key={book.id}
                                >

                                    <Link
                                        className="bookmark-cover"
                                        to={`/books/${book.id}`}
                                        aria-label={`${book.title} 상세 보기`}
                                    >
                                        {book.coverImageUrl ? (
                                            <img
                                                src={
                                                    book.coverImageUrl.startsWith(
                                                        "/images/covers/"
                                                    )
                                                        ? `http://localhost:8080${book.coverImageUrl}`
                                                        : book.coverImageUrl
                                                }
                                                alt={book.title}
                                                loading="lazy"
                                            />
                                        ) : (
                                            <span className="mypage-cover-placeholder">
                                                NO IMAGE
                                            </span>
                                        )}
                                    </Link>

                                    <div className="mypage-bookmark-info">

                                        <Link
                                            className="bookmark-title"
                                            to={`/books/${book.id}`}
                                        >
                                            {book.title}
                                        </Link>

                                        {book.author && (
                                            <p className="mypage-bookmark-author">
                                                {book.author}
                                            </p>
                                        )}

                                    </div>

                                    <button
                                        type="button"
                                        className="bookmark-remove"
                                        onClick={() =>
                                            handleRemoveBookmark(book.id)
                                        }
                                    >
                                        북마크 해제
                                    </button>

                                </div>

                            ))}

                        </div>
                    )}

                </section>

            </div>
        </div>
    );
}

export default MyPage;