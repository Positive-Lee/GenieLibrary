const API_URL = "http://localhost:8080/auth";

// 로그인
export async function login(email, pw) {
    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, pw })
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "로그인 실패");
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

// 회원 정보 수정
export async function updateUser(data){
    const response = await fetch(`${API_URL}/me`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("accessToken")}`
        },
        body: JSON.stringify(data)
    });

    if(!response.ok){
        const error = await response.json().catch(() => ({}));
        throw new Error(error.message || "회원 정보 수정 실패");
    }
}

// 회원 탈퇴
export async function deleteUser(pw){
    const token = localStorage.getItem("accessToken");

    const response = await fetch(`${API_URL}/me`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({pw})
    });

    if(!response.ok){
        const error = await response.json().catch(() => ({}));
        throw new Error(error.message || "회원 탈퇴  실패");
    }
}

export async function checkLogin() {
    const token = localStorage.getItem("accessToken");

    if(!token) return false;

    const response = await fetch(`${API_URL}/me`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    if (response.status === 401) return false;

    if(!response.ok){
        throw new Error("인증 확인 실패");
    }

    return true;
}
