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

    const handleChange = (e) => {
        setForm({
            ...form, [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setError("");

        const data = {};

        for (const field of ["name", "nickname"]) {
            if(form[field] !== user[field]) {
                data[field] = form[field];
            }
        }

        if(form.pw){
            data.pw = form.pw;
        }

        if(data.email || data.pw){
            data.currentPw = form.currentPw;
        }

        if(Object.keys(data).length === 0){
            setError("변경된 정보가 없습니다.");
            return;
        }

        try{
            await updateUser(data);
            alert("회원 정보가 업데이트되었습니다.");

            if(data.pw) {
                alert("다시 로그인 해주세요.");
                onLogout();
            } else{
                onUpdate({...user, name: form.name, nickname: form.nickname});
            }
        } catch(err) {
            setError(err.message);
        }
    };

    const handleDelete = async () => {
        if(!window.confirm("정말 탈퇴하시겠습니까?")){
            return;
        }

        if(!form.currentPw){
            setError("비밀번호를 입력해주세요.");
            return;
        }

        try{
            await deleteUser(form.currentPw);
            alert("회원탈퇴가 완료되었습니다.");
            onLogout();
        } catch(err) {
            setError(err.message);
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
                {error && <p>{error}</p>}
                <button type="submit">회원 정보 수정</button>
                <button type="button" onClick={handleDelete}>회원 탈퇴</button>
            </form>
            <section className="bookmarks">
                <h2>북마크 목록</h2>

                {bookmarks.length === 0 && (
                    <p>북마크한 도서가 없습니다.</p>
                )}

                {bookmarks.map(book => (
                    <div key={book.id}>
                        <Link to={`/books/${book.id}`}>{book.title}</Link>
                        <button onClick={() => handleRemoveBookmark(book.id)}>북마크 해제</button>
                    </div>
                ))}
            </section>
        </div>
    )
}

export default MyPage;