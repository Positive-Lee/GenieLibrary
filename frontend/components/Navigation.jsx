import { NavLink } from "react-router-dom";

function Navigation({user}) {
  return (
    <nav className="navigation">
      {/* 홈페이지(도서 목록)로 이동 */}
      <NavLink to="/">
        도서 목록
      </NavLink>

      {/* 도서 등록 페이지로 이동 */}
      <NavLink to={user ? "/books/new" :"login"}
      onClick={() => {
        if(!user){
          alert("회원가입 및 로그인 후 이용해주세요.")
        }
      }}>
        도서 등록
      </NavLink>
    </nav>
  );
}

export default Navigation;