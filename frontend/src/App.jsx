import './App.css';
import { useState, useEffect } from 'react';
import {checkLogin } from '../components/auth';
import Header from '../components/Header';
import Navigation from '../components/Navigation';
import BookForm from './BookForm';
import BookItem from '../components/BookItem';
import BookList from '../components/BookList';
import { Route, Routes, useNavigate, Navigate } from 'react-router-dom';
import Home from './Home';
import BookContent from './BookContent';
import BookEdit from './BookEdit';
import Login from './Login';
import Signup from './Signup';
import MyPage from './MyPage';

function App() {
  const [user, setUser] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
});

const handleLogin = (data) => {
  const {accessToken, ...userInfo} = data;
  setUser(userInfo);
  localStorage.setItem("user", JSON.stringify(userInfo));
  localStorage.setItem("accessToken", accessToken);
};

const handleLogout = () => {
  setUser(null);
  localStorage.removeItem("user");
  localStorage.removeItem("accessToken");
  navigate("/");
};

const handleUpdateUser = (userInfo) => {
  setUser(userInfo);
  localStorage.setItem("user", JSON.stringify(userInfo));
};

  const [searchKeyword, setSearchKeyword] = useState("");
  const navigate = useNavigate();

  const handleSearch = (keyword) => {
    setSearchKeyword(keyword.trim());
    navigate('/search');
  };

  useEffect(() => {
    async function validateLogin(){
      try{
        const valid = await checkLogin();
        if(!valid){
          setUser(null);
          localStorage.removeItem("user");
          localStorage.removeItem("accessToken");
        }
      } catch (error) {
        console.error(error);
      }
    }
    validateLogin();
  }, []);

  return (
    <>
      <Header onSearch={handleSearch}
      user={user}
      onLogout={handleLogout} />

      <Navigation user={user} />

      <Routes>
  {/* 홈페이지 - 전체 도서 목록 */}
  <Route
    path="/"
    element={<Home searchKeyword="" />}
  />

  {/* 검색 결과 페이지 */}
  <Route
    path="/search"
    element={<Home searchKeyword={searchKeyword} />}
  />
  {/* 도서 등록 */}
  <Route path="/books/new" element={user ? <BookForm /> : <Navigate to="/login" replace />} />

  {/* 도서 상세 */}
  <Route path="/books/:id" element={<BookContent user={user}/>} />

  {/* 도서 수정 */}
  <Route path="/books/:id/edit" element={user ? <BookEdit /> : <Navigate to="/login" replace />} />

  {/* 로그인 페이지 */}
  <Route path="/login" element={<Login onLogin={handleLogin} />} />

  {/* 회원 가입 페이지 */}
  <Route path="/signup" element={<Signup />} />

  {/* 마이페이지 */}
  <Route path="/mypage" element={user ? (
    <MyPage 
    user={user}
    onUpdate={handleUpdateUser}
    onLogout={handleLogout} /> 
  ) : (<Navigate to="/login" replace />)} />
</Routes>
    </>
  );
}

export default App;