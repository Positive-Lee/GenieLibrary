import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signup } from "../components/auth";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    pw: "",
    name: "",
    nickname: ""
  });

  const [confirmPw, setConfirmPw] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (form.pw !== confirmPw) {
      setError("비밀번호가 일치하지 않습니다.");
      return;
    }

    try {
      await signup(form);
      alert("회원가입이 완료되었습니다.");
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h1>회원가입</h1>

        <form onSubmit={handleSignup}>
          <label>이메일</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            type="email"
          />

          <label>비밀번호</label>
          <input
            name="pw"
            type="password"
            value={form.pw}
            onChange={handleChange}
            required
          />

          <label>비밀번호 확인</label>
          <input
            type="password"
            value={confirmPw}
            onChange={e => setConfirmPw(e.target.value)}
            required
          />

          <label>이름</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            type="text"
          />

          <label>닉네임</label>
          <input
            name="nickname"
            type="text"
            value={form.nickname}
            onChange={handleChange}
            required
          />

          {error && <div className="login-error">{error}</div>}

          <button type="submit" className="login-button">
            회원가입
          </button>
        </form>

        <div className="signup-link">
          이미 회원이신가요?
          <Link to="/login">로그인</Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;