import "./Login.css";
import {useState} from "react";
import {useNavigate, Link} from "react-router-dom";
import {login} from "../components/auth";

function Login({onLogin}) {
    const [email, setEmail] = useState("");
    const [pw, setPw] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleLogin = async(e) => {
        e.preventDefault();
        
        setError("");
        if(loading) return;
        setLoading(true);

        try {
            const user = await login(email, pw);
            onLogin(user);
            navigate("/");
        } catch (error) {
            setError(error.message);
        } finally {
          setLoading(false);
        }
    };
    return (
    <div className="login-page">
      <div className="login-container">
        <h1>로그인</h1>
        <p>Genie Library에 오신 것을 환영합니다.</p>

        <form onSubmit={handleLogin}>
          <label htmlFor="email">이메일</label>
          <input
            id="email"
            type="text"
            placeholder="이메일을 입력하세요"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            required
          />

          <label htmlFor="pw">비밀번호</label>
          <input
            id="pw"
            type="password"
            placeholder="비밀번호를 입력하세요"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            autoComplete="current-password"
            required
          />

          {error && <p style={{color: "red"}}>{error}</p>}
          <button type="submit" className="login-button" disabled={loading}>
            {loading ? "로그인 중..." : "로그인"}
          </button>
        </form>

        <div className="signup-link">
          아직 회원이 아니신가요?
          <Link to="/signup">회원가입</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;