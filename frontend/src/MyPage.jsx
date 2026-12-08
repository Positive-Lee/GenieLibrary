import "./MyPage.css";
import {useState, useEffect} from "react";
import {updateUser, deleteUser} from "../components/auth";
import { getBookmarks, deleteBookmark } from "../components/bookmark";
import { Link } from "react-router-dom";

function MyPage({user, onUpdate, onLogout}) {
    const [form, setForm] = useState({
        name: user.name,
        nickname:user.nickname,
        email: user.email,
        currentPw: "",
        pw: ""
    });

    const [bookmarks, setBookmarks] = useState([]);

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(null);

    const handleChange = (e) => {
        setForm({
            ...form, [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setError("");
        if(loading) return;

        setLoading("update");

        const data = {};

        for (const field of ["name", "nickname"]) {
            if(form[field] !== user[field]) {
                data[field] = form[field];
            }
        }

        if(Object.keys(data).length === 0){
            setError("변경된 정보가 없습니다.");
            return;
        }

        try{
            await updateUser(data);
            alert("회원 정보가 업데이트되었습니다.");

            onUpdate({
                ...user,
                name: form.name,
                nickname: form.nickname
            });
        } catch(err) {
            setError(err.message);
        } finally {
            setLoading(null);
        }
    };

    const handlePasswordUpdate = async () => {
        setError("");
        console.log("현재 비밀번호 입력 여부:", !!form.currentPw);
        console.log("새 비밀번호 입력 여부:", !!form.pw);

        if(loading) return;

        setLoading("password");

        if(!form.currentPw || !form.pw) {
            setError("현재 비밀번호와 새 비밀번호를 입력해주세요.");
            return;
        }

        if(form.currentPw === form.pw){
            setError("현재 비밀번호와 다른 비밀번호를 입력해주세요.");
            return;
        }

        try {
            await updateUser({
                currentPw: form.currentPw,
                pw: form.pw
            });

            alert("비밀번호가 변경되었습니다. 다시 로그인해주세요.");
            onLogout();
        } catch(error){
            setError(error.message);
        } finally {
            setLoading(null);
        }
    }

    const handleDelete = async () => {
        setError("");

        if(loading) return;

        if(!form.currentPw){
            setError("비밀번호를 입력해주세요.");
            return;
        }

        if(!window.confirm("정말 탈퇴하시겠습니까?")){
            return;
        }

        setLoading("delete")

        try{
            await deleteUser(form.currentPw);
            alert("회원탈퇴가 완료되었습니다.");
            onLogout();
        } catch(err) {
            setError(err.message);
        } finally {
            setLoading(null);
        }
    };

    useEffect(() => {
        getBookmarks()
        .then(setBookmarks)
        .catch(error => setError(error.message));
    }, [user.id]);

    async function handleRemoveBookmark(bookId) {
        try{
            await deleteBookmark(bookId);

            setBookmarks(prev =>
                prev.filter(book => book.id !== bookId)
            );
        } catch(error){
            setError(error.message);
        }
    }

    return (
        <div className="mypage">
            <h1>마이페이지</h1>

            <form onSubmit={handleUpdate}>
                <label>이름</label>
                <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required />
                <label>닉네임</label>
                <input
                name="nickname"
                value={form.nickname}
                onChange={handleChange}
                required />
                <button type="submit" disabled={loading !== null}>{loading === "update" ? "수정 중..." : "회원 정보 수정"}</button>
                <h3>비밀번호 변경</h3>
                <label>현재 비밀번호</label>
                <input
                type="password"
                name="currentPw"
                value={form.currentPw}
                onChange={handleChange}
                />
                <label>새 비밀번호</label>
                <input
                type="password"
                name="pw"
                value={form.pw}
                onChange={handleChange}
                />
                <button type="button" onClick={handlePasswordUpdate} disabled={loading !== null}>
                    {loading === "password" ? "변경 중..." : "비밀번호 변경"}
                </button>
                {error && <p>{error}</p>}
                <button type="button" onClick={handleDelete} disabled={loading !== null}>{loading === "delete" ? "처리 중..." : "회원 탈퇴"}</button>
            </form>
            <section className="bookmarks">
                <h2>북마크 목록</h2>

                {bookmarks.length === 0 && (
                    <p>북마크한 도서가 없습니다.</p>
                )}

                {bookmarks.map(book => (
                    <div className="bookmark-row" key={book.id}>
                        <Link
                            className="bookmark-cover"
                            to={`/books/${book.id}`}
                            aria-label={`${book.title} 상세 보기`}
                        >
                            {book.coverImageUrl && (
                                <img
                                    src={
                                        book.coverImageUrl.startsWith("/images/covers/")
                                            ? `http://localhost:8080${book.coverImageUrl}`
                                            : book.coverImageUrl
                                    }
                                    alt=""
                                    loading="lazy"
                                />
                            )}
                        </Link>

                        <Link className="bookmark-title" to={`/books/${book.id}`}>
                            {book.title}
                        </Link>

                        <button
                            type="button"
                            className="bookmark-remove"
                            onClick={() => handleRemoveBookmark(book.id)}
                        >
                            북마크 해제
                        </button>
                    </div>
                ))}
            </section>
        </div>
    )
}

export default MyPage;