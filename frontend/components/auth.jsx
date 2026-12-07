const API_URL = "http://localhost:8080/auth";

// 로그인
export async function login(email, pw) {
    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("accessToken")}`
        },
        body: JSON.stringify({ email, pw })
    });

    if (!response.ok) {
        throw new Error("이메일 또는 비밀번호가 일치하지 않습니다.");
    }

    return await response.json();
}

// 회원가입
export async function signup(data) {
    const response = await fetch(`${API_URL}/signup`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.message || "회원가입 실패");
    }
}