# GenieLibrary
Genie Library - React &amp; Spring Boot

> KT AIVLE School 10기 AI 트랙
> 
> 수도권 01반 02조 | Mini Project 05
> 
> AI 기반 도서 관리 및 창작 지원 플랫폼

## 1. 프로젝트 개요

Genie Library는 누구나 글을 작성하고 AI의 도움을 받아
자신만의 작품을 완성할 수 있도록 설계된

미니프로젝트 4에서 개발한 Frontend 기반 도서 관리 서비스를
Spring Boot 기반 Backend 및 H2 Database와 연동하여 
풀스택 도서 관리 서비스로 확장하는 프로젝트입니다.

단순한 도서 관리 기능을 넘어 OpenAI API를 활용하여
사용자가 작성한 글의 제목과 내용에 어울리는 표지를
생성하고 시각적인 창작 경험을 제공합니다.

## 2. 문제 정의

- 기존 텍스트 중심 도서 관리 방식의 직관성 부족
- 도서 표지 이미지를 수동으로 검색하고 등록하는 불편함
- Backend 개발 및 외부 API 연동에 대한 실습 경험 부족

## 3. 프로젝트 목표

- Spring Boot 기반의 안정적이고 확장 가능한 도서 관리 시스템 구축
- 도서 등록, 조회, 수정, 삭제(CRUD) 기능 구현
- OpenAI API를 활용한 AI 도서 표지 생성
- Frontend, Backend, Database 간 연동 및 통합 검증
- 사용자 인증 및 권한 관리를 통한 서비스 기능 확장

## 4. 프로그램 활용 및 기대효과

- 일기부터 소설까지 다양한 형태의 창작물 관리
- 글의 제목과 내용에 어울리는 AI 표지 이미지 생성
- 도서 표지 제작 과정의 편의성 향상
- 시각적 요소를 활용한 직관적인 도서 관리
- AI를 활용한 감성적인 창작 경험 제공

## 5. 팀원 및 R&R

| 이름 | 담당 역할 |

| 박채화 | 조장 / PM / 노션 |
| 이대원 | 발표자 / Backend 개발 1 |
| 김혜림 | Backend 개발 2 |
| 이준영 | Backend 개발 3 |
| 홍혜원 | 서기 / AI / Frontend 연동 |
| 하원호 | 통합 / 예외 처리 |

## 6. 프로젝트 진행 일정

| 일차 | 미션 | 주요 개발 내용 |

| DAY 01 | Mission 1, 2 | 기획 및 설계, 개발 환경 설정 |
| DAY 02 | Mission 3, 4 | Backend 구현, CRUD 및 풀스택 검증 |
| DAY 03 |
| DAY 04 |

# DAY 01. 기획 및 설계 / 환경 설정

- 일자: 2026.12.04

## 1. 개요

기존 Frontend 프로젝트의 데이터 구조와 API 호출 패턴을
분석하고, 이를 기반으로 Backend 시스템을 설계하였습니다.

ERD 및 API 정의서를 작성하고 Spring Boot 프로젝트 생성,
Book Entity 정의, 계층별 기본 구조 및 CORS 설정을 통해 
Backend 개발 환경을 구축하였습니다.

### Mission 1. 기획 및 설계

- 기존 Frontend의 db.json 데이터 구조 분석
- fetch 호출 패턴 및 요청·응답 구조 분석
- Book Entity 필드 도출 및 ERD 작성
- RESTful API 기반 5개 필수 Endpoint 설계
- Frontend 호출 패턴을 고려한 Backend 설계

### Mission 2. 개발 환경 설정

- Spring Boot 프로젝트 생성
- 프로젝트 의존성 설정
- Book Entity 및 Lombok 적용
- Repository, Service, Controller 기본 구조 구축
- WebConfig를 활용한 CORS 설정
- GitHub 기반 협업 환경 구축

## 2. 기술 스택

| 구분 | 사용 기술 |

| Frontend | React, JavaScript, Vite |
| Backend | Java, Spring Boot |
| ORM | Spring Data JPA |
| Database | H2 Database |
| Library | Lombok, Validation |
| IDE | IntelliJ IDEA | 
| 협업 도구 | Git, GitHub, Notion |
| API 통신 | REST API, JSON |

## 3. 실행 방법

### Backend 개발 환경 설정

1. Spring Initializer를 활용하여 프로젝트를 실행.
2. Web, JPA, H2, Lombok, Validation 의존성을 추가.
3. application.yml에 Backend 환경을 설정.
4. IntelliJ에서 BookappApplication을 실행.

### 서버 환경 설정

| 항목 | 설정 |

| Frontend | http://localhost:5173 |
| Backend | http://localhost:8080 |
| H2 Console | http://localhost:8080/h2-console |
| JPA ddl-auto | create |
| CORS 허용 주소 | http://localhost:5173 |

## 4. API 명세

### 필수 REST API 설계

| 기능 | Method | Endpoint |

| 도서 전체 조회 | GET | /books |
| 도서 상세 조회 | GET | /books/{id} |
| 도서 등록 | POST | /books |
| 도서 수정 | PATCH | /books/{id} |
| 도서 삭제 | DELETE | /books/{id} |

AI 도서 표지 저장은 별도의 Endpoint를 생성하지 않고, 
PATCH/books/{id} 요청에 coverImageUrl 필드를 전달하는 
방식으로 설계하였습니다.

## 5. R&R (역할 및 책임)

| 담당자 | 주요 수행 업무 |

| 박채화 | API 정의서 작성, 프로젝트 관리 및 기록 |
| 이대원 | ERD 작성, Spring Boot 프로젝트 생성, 계층 구조 구축 |
| 김혜림 | API 정의서 작성 및 CSS UI/UX 디자인 |
| 이준영 | Frontend 분석, 계층 구조 및 CORS, Git 설정 |
| 홍혜원 | Frontend 분석, 계층 구조 및 CORS |
| 하원호 | ERD 작성, Book Entity 및 Lombok 적용 |

## 6. 트러블슈팅

### 6-1. 프로젝트 초기 설정 누락

- 문제점: IntelliJ 프로젝트 생성 시 의존성(Dependency),
  Lombok 등 필수 개발 환경 설정 누락
- 해결 방법: 이준영 팀원이 누락된 설정을 추가하고
  프로젝트 업데이트 진행
- 결과: 프로젝트 개발 환경 보완

### 6-2. GitHub Push 및 Pull 문제

- 문제점: 팀원 간 IntelliJ 개발 환경 불일치로 
  Push 및 Pull 과정에서 문제 발생
- 확인 원인: 팀원별 Gradle JVM  버전 불일치
- 해결 방법: Gradle JVM을 Oracle OpenJDK 17.0.12로 통일
- 결과: 팀원 간 개발 환경 일원화

### 6-3. 로그인 ID 데이터 타입 문제

- 문제점: 로그인 사용자 ID의 int 및 Long 타입 관련 문제
- 검토 내용: 기존 JSON의 users 데이터 구조 및 id 필드 확인
- 결과: 사용자 ID 데이터 타입 통일 필요성 확인

## 7. 주요 구현 결과

### OUTPUT (산출물)

- Frontend 분석 자료
- ERD 설계 자료
- API 정의서 통합 관리 자료
- Spring Boot 프로젝트
- Book Entity 및 Lombok 적용
- Backend 계층별 기본 구조
- CORS 설정
- Notion 및 GitHub 협업 환경

### OUTCOME (개발 성과)

- 기존 Frontend 구조 분석을 통한 Backend 개발 방향 수립
- ERD 및 API 정의를 통한 시스템 설계 기반 마련
- 계층별 역할 분리를 통한 Backend 개발 기반 구축
- GitHub 및 Notion을 활용한 팀 협업 환경 구축

### 추가 개선 사항

- 로그인 기능 추가에 따른 API 정의서 업데이트
- Frontend 분석 자료 수정
- ERD 수정 및 업데이트

# DAY 02. Backend 구현 및 풀스택 통합 검증

## 1. 개요

1일차에 설계한 Backend 구조를 기반으로 
Repository, Service, Controller를 구현하였습니다.
 
도서 조회, 등록, 수정, 삭제(CRUD) 기능을 구현하고
Frontend와 Backend 연동 및 풀스택 통합 검증을 진행하였습니다.

추가적으로 회원가입, 로그인, 회원 정보 수정,
회원 탈퇴 및 사용자별 권한 관리 기능을 구현하였습니다.

Database 업데이트 및 수정, 서버 관리, DB Seed 생성을
진행하였으며, CSS 디자인을 통해 UI/UX를 개선하였습니다.

### Mission 3. Repository + Service + GET 2종

- BookRepository 구현
- JpaRepository를 활용한 데이터 접근
- BookService 단일 클래스 구현
- 도서 목록 및 상세 조회 기능 구현
- BookController 구현
- GET API 2종 구현
- Frontend와 Backend 1차 연동

### Mission 4. POST / PATCH / DELETE + Validation

- POST 도서 등록 기능 구현
- @Valid 및 @NotBlank를 활용한 유효성 검증
- PATCH 도서 수정 기능  구현
- DELETE 도서 삭제 기능 구현
- Postman을 활용한 CRUD API 테스트
- React 기반 풀스택 통합 검증

### 추가 개발 기능

- 회원가입 및 로그인 기능
- 이메일 중복 가입 방지
- 회원 정보 수정 및 회원 탈퇴 기능 
- 사용자별 도서 수정 및 삭제 권한 관리
- 회원과 비회원의 서비스 이용 권한 구분
- 도서 리뷰 관리 기능
- 리뷰 작성자 닉네임 표시
- Database 업데이트 및 수정
- DB Seed 생성
- Frontend UI 디자인 및 CSS 스타일링

## 2. 기술 스택

| 구분 | 사용 기술 |

| Frontend | React, JavaScript, CSS, Vite |
| Backend | Java, Spring Boot |
| ORM | Spring Data JPA, JpaRepository |
| Database | H2 Database |
| Validation | @Valid, @NotBlank | 
| Library | Lombok |
| API 통신 | REST API, JSON, Fetch |
| API Test | Postman |
| IDE | IntelliJ IDEA |
| 협업 도구 | Git, GitHub, Notion |

## 3. 실행 방법

### Backend

1. IntelliJ에서 Spring Boot 프로젝트를 실행합니다.
2. BookappApplication을 실행합니다.
3. localhost:8080에서 Backend API에 접근합니다. 

### Frontend

1. 터미널에서 frontend 디렉터리로 이동합니다.
2. npm install 명령어로 패키지를 설치합니다.
3. npm run dev 명령어로 Frontend를 실행 합니다.
4. http://localhost:5173에 접속합니다.

### Frontend 실행 명령어

    cd frontend
    npm install
    npm run dev

### API 테스트 

1. Postman을 실행.
2. HTTP Method 및 API Endpoint를 설정.
3. 요청 데이터를 입력하고 API 요청을 전송.
4. HTTP Status Code 및 Response Body를 확인.
5. React 화면에서 기능 동작을 확인.

## 4. API 명세

### 도서 CRUD API 

| 기능 | Method | Endpoint | 정상 응답 규격 |

| 도서 전체 조회 | GET | /books | 200 Ok |
| 도서 상세 조회 | GET | /books/{id} | 200 Ok |
| 도서 등록 | POST | /books | 201 Created |
| 도서 수정 | PATCH | /books/{id} | 200 Ok |
| 도서 삭제 | DELETE | /books/{id} | 204 No Content |

### API 구현 방식

- GET: 도서 전체 목록 및 상세 정보 조회
- POST: 신규 도서 등록 및 입력 데이터 유효성 검증
- PATCH: 요청받은 필드 중 null이 아닌 데이터만 수정
- DELETE: 도서 삭제 및 응답 본문 없이 상태 코드 반환

### 추가 API 설계

- 회원가입 및 로그인 관련 API
- 회원 정보 관리 관련 API
- 도서 리뷰 관리 관련 API

## 5. R&R (역할 및 책임)

| 담당자 | 주요 수행 업무 |

| 박채화 | DELETE 구현, CRUD 검증, 풀스택 통합 검증, Notion 관리 |
| 이대원 | BookController, Frontend 연동, POST, PATCH, 유효성 검증, 사용자 권한 관리, LOGIN CRUD 구현 |
| 김혜림 | Home, Login, Book Update CSS 디자인, 로그인 API 검토 |
| 이준영 | BookRepository 구현, Database 업데이트 및 수정, DB Seed 생성, 서버 관리 |
| 홍혜원 | 로그인, 회원가입, 회원 탈퇴, 회원 정보 수정, 비회원 페이지 이동 처리 |
| 하원호 | BookService 구현 및 수정 |

## 6. 트러블슈팅

### 6-1. API 정의서와 실제 기능 간 불일치

- 문제점: API 007의 정의와 실제 Frontend 기능 간
  불일치 발견
- 기존 정의: 기존 도서 AI 표지 저장
- 해결 방법: 도서 표지 이미지 변경 (Drag & Drop)으로
  API 정의서 수정
- 결과: API 정의서와 실제 구현 기능 간 일관성 확보

### 6-2. H2 Console 로그인 실패

- 문제점: H2 Console 접속 시 로그인 실패
- 해결 방법: JDBC URL 및 데이터베이스 접속 정보 확인

| 항목 | 설정 정보 |

| JDBC URL | jdbc:h2:file:./data/genielibrary |
| Username | 프로젝트 설정 파일 참조 |
| Password | 프로젝트 설정 파일 참조 |

- 결과: 데이터베이스 접속 설정 확인

### 6-3. 도서 등록 및 삭제 기능 오류 

- 문제점: 기본 CRUD API 테스트 성공 이후
  도서 등록 및 삭제 기능에서 버그 발생
- 해결 방법: genielibrary.mv.db 관련 수정 작업 진행
- 결과: 도서 등록 및 삭제 기능 복구 완료

### 6-4. 로그인 기능 오류

- 문제점: 로그인 기능 구현 과정에서 버그 발생
- 해결 방법: API 코드의 사용자 식별 필드를 id로 통일
- 결과: 사용자 식별 필드의 일관성 확보

## 7. 주요 구현 결과 

### OUTPUT (산출물)

#### Backend 

- BookRepository 구현
- BookService 구현
- BookController 구현
- 도서 CRUD 기능 구현
- 입력 데이터 유효성 검증

#### Database 및 서버 관리

- Database 업데이트 및 수정
- 서버 관리
- DB Seed 생성

#### 사용자 인증 및 권한 관리

- 로그인 및 회원가입 기능
- 이메일 중복 가입 방지
- 로그인 관련 API 추가
- LOGIN CRUD 기능 구현
- 회원 탈퇴 및 회원 정보 수정 기능 추가
- 회원만 도서 등록 가능
- 비회원 도서 등록 시 회원가입 페이지로 이동
- 다른 사용자의 도서 수정 및 삭제 제한

#### 리뷰 관리 

- 도서 리뷰 기능 구현
- 리뷰 작성자 닉네임 표시
- 리뷰 작성자 외 수정 및 삭제 제한
- 비회원 도서 리뷰 열람 제한

#### Frontend 및 통합 검증

- Frontend와 Backend 연동
- Postman 기반 CRUD API 테스트
- 풀스택 통합 검증 수행
- Home 페이지 CSS 디자인
- Login 페이지 CSS 디자인
- Book Update 페이지 CSS 디자인

### OUTCOME (개발 성과)

- Database 기반 도서 관리 기능 구현
- Frontend와 Backend 간 REST API 연동
- DB Seed 생성을 통한 초기 데이터 구성
- 서버 및 Database 환경 관리
- 사용자 인증을 통한 회원 및 비회원 권한 구분
- 사용자가 등록한 도서를 직접 관리할 수 있도록 권한 부여
- 다른 사용자의 무단 수정 및 삭제 방지
- 리뷰 작성자 기반 접근 권한 관리
- CSS 디자인을 통한 사용자 인터페이스 개선

### 미완료 및 추가 개선 사항

- 사용자 1인당 추천 또는 비추천 1회 제한 기능
- 오류 수정 이후 풀스택 재검증

# DAY 03. 사용자 정의 예외 및 트랜젝션, 전역 예외 처리

## 1. 개요

2일차에 구현하 Backend 구조를 기반으로
사용자 정의 예외, 트랜젝션 및 전역 예외 처리를
구현하였습니다.

BookNotFoundException을 활용한 도서 조회 예외 처리와
@Transactional을 활용한 데이터 일관성 관리를 
진행하엿습니다.

GlobalExceptionHandler를 구현하여 도서 조회 실패 및 
입력 데이터 유효성 검증 실패에 대한 예외 처리 기능을
구현하였습니다.

추가적으로 회원별 도서 추천 및 비추천 제한,
북마크, 마이페이지, 사용자 프로필, 도서 장르 선택,
AI 키워드 기반 맞춤형 도서 표지 생성 기능을
구현하였습니다.

기존 기능에서 발생한 오류를 수정하고
CSS 디자인을 통해 UI/UX를 개선하였습니다.

### Mission 5. 사용자 정의 예외 + @ Transactional

- exception 패키지 내 BookNotFoundException 클래스 구현
- RuntimeException을 상속한 사용자 정의 예외 구현
- BookService 상세 조회 메서드에 예외 발생 로직 추가
- 존재하지 않는 도서 조회 시 BookNotFoundException 발생
- CUD 메서드(생성, 수정, 삭제)에 @Transactional 적용
- RuntimeException 발생 시 자동 Rollback 처리
- 조회 메서드에 @Transactional(readOnly = true) 적용
- 읽기 전용 트렌잭션을 통한 조회 최적화

### Mission 6. 전역 예외 처리

- exception 패키지 내 GlobalExceptionHandler 클래스 구현
- @RestControllerAdvice 어노테이션 적용
- Controller에서 발생하는 예외의 일관된 처리
- @ExceptionHandler를 활용한 사용자 정의 예외 처리
- ResponseEntity를 활용한 HTTP 상태 코드 반환
- 존재하지 않는 도서 조회 시 404 Not Found 반환
- MethodArgumentNotValidException 예외 처리
- 입력 데이터 유효성 검증 실패시 400 Bad Request 반환
- 유효성 검증에 실패한 필드의 오류 메시지 변환

### 추가 개발 기능

#### 도서 관리

- 회원 1인당 도서별 추천 또는 비추천 1회 제한 기능
- 사용자별 도서 추천 및 비추천 상태 조회 기능 
- 내가 등록한 도서 목록 기능
- 도서 삭제 전 사용자 확인창 구현
- 도서 등록 시 장르 선택 기능
- 도서 목록 장르별 선택 및 최신순 정렬 기능
- 도서 카드 호버 플립(Hover Flip) 기능
- Server 이미지 저장소 수정 및 업데이트

#### 사용자 인증 및 회원 관리

- 회원 ID 기반 회원 탈퇴 처리
- 회원 탈퇴 시 기존 등록 도서 유지
- 회원 정보 수정 및 비밀번호 변경 기능 분리
- userId 기반 작성자 여부 검증
- 비회원 도서 추천 제한
- 로그인 및 회원 정보 변경 시 로딩 기능 추가

#### 마이페이지 및 북마크

- 마이페이지 구현
- 사용자 프로필 카드 기능
- 사용자 프로필 사진 기능
- 북마크 등록 및 해제 기능
- 나의 북마크 목록 기능
- 북마크 목록 내 도서 표지 이미지 표시
- 북마크 도서 클릭 시 상세 페이지 이동
- 홈페이지 닉네임 클릭 시 마이페이지 이동

#### 리뷰 관리

- Review 관련 코드 수정 및 업데이트
- 리뷰 추천(좋아요) 기능
- 다른 회원 리뷰 수정 및 삭제 버튼 제한
- 도서 삭제 시 해당 도서의 리뷰 함께 삭제

#### AI 표지 생성

- AI 기반 도서 표지 키워드 추천
- 해시태그 형태의 추천 키워드 제공
- 사용자 선택에 따른 키워드 추가 및 삭제
- AI 표지 카워드 재추천 기능
- 이미지 품질 및 크기 선택 가능
- AI 키워드 기반 맞춤형 도서 표지 생성

#### Frontend UI/UX 개선

- Home.jsx 수정 및 업데이트
- 전체 화면 여백 조정
- 홈페이지 제목 옆 사용자 닉네임 배치
- 닉네임 옆 마이페이지 이동 화살표 추가
- 리뷰 수정 및 삭제 버튼 크기 조정
- 마이페이지 UI 디자인
- 사용자 요청 처리 시 로딩 기능 추가
- CSS 디자인 및 스타일링 개선

## 2. 기술 스택
| 구분 | 사용 기술 |

| Frontend | React, JavaScript, CSS, Vite |
| Backend | Java, Spring Boot |
| ORM | Spring Data JPA, JpaRepository |
| Database | H2 Database |
| Transaction | @Transactional, @Transactional(readOnly = true) |
| Exception | RuntimeException, BookNotFoundException |
| Global Exception | GlobalExceptionHandler, @RestControllerAdvice, @ExceptionHandler |
| Validation | @Valid, @NotBlank, MethodArgumentNotValidException |
| Authentication | TokenService, Authorization Header |
| HTTP Response | ResponseEntity, HTTP Status Code |
| Library | Lombok |
| API 통신 | REST API, JSON, Fetch |
| API Test | Postman |
| IDE | IntelliJ IDEA |
| 협업 도구 | Git, GitHub, Notion |

## 3. 실행 방법

### Backend

1. IntelliJ에서 Spring Boot 프로젝트를 실행합니다.
2. BookappApplictiond을 실행합니다.
3. localhost:8080에서 Backend API에 접근합니다.

### Frontend

1. 터미널에서 frontend 디렉터리로 이동합니다.
2. npm install 명령어로 패키지를 설치합니다.
3. npm run dev 명령어로 Frontend를 실행합니다.
4. http://localhost:5173에 접속합니다.

### Frontend 실행 명령어

    cd frontend
    npm install
    npm run dev

### Frontend 포트 지정 실행 명령어

    npm run dev -- --port 5173 --strictPort

### API 테스트

1. Postmand을 실행. 
2. HTTP Method 및 API Endpoint를 설정.
3. 인증이 필요한 API는 Authorization Header를 설정.
4. 정상 요청 및 예외 발생 요청을 전송.
5. HTTP Status Code 및 Response Body를 확인.
6. 존재하지 않는 도서 조회 시 404 응답을 확인.
7. 입력 데이터 유효성 검증 실패 시 400 응답을 확인.
8. React 화면에서 기능 동작을 확인.

## 4. API 명세

### 도서 CRUD 및 검색 API

| 기능 | Method | Endpoint | 정상 응답 규격 |

| 도서 전체 조회 | GET | /books | 200 OK |
| 도서 상세 조회 | GET | /books/{id} | 200 OK |
| 도서 등록 | POST | /books | 201 Created |
| 도서 부분 수정 | PATCH | /books/{id} | 200 OK |
| 도서 삭제 | DELETE | /books/{id} | 204 No Content |
| 도서 검색 | GET | /books?title_like={keyword} | 200 OK |

### 도서 추천 및 비추천 API

| 기능 | Method | Endpoint | 정상 응답 규격 |

| 도서 추천 토글 | POST | /books/{bookId}/recommend | 200 OK |
| 도서 추천 상태 조회 | GET | /books/{bookId}/recommend | 200 OK |
| 도서 비추천 토글 | POST | /books/{bookId}/not-recommend | 200 OK |
| 도서 비추천 상태 조회 | GET | /books/{bookId}/not-recommend | 200 OK |

### API 구현 방식

- 기존 PATCH 기반 도서 추천 및 비추천 API 변경
- POST 기반 도서 추천 및 비추천 토글 API 구현
- GET 기반 사용자별 추천 및 비추천 상태 조회 API 구현
- BookRecommendService를 활용한 도서 추천 관리
- BookNotRecommendService를 활용한 도서 비추천 관리
- RecommendResponse를 활용한 추천 응답 데이터 반환
- NotRecommendResponse를 활용한 비추천 응답 데이터 반환
- userId와 bookId를 활용한 사용자별 추천 및 비추천 처리

### 사용자 인증 처리

- Authorization Header를 활용한 인증 정보 전달
- TokenService를 활용한 사용자 토큰 검증
- 토큰 검증을 통한 로그인 회원의 userId 추출
- 도서 등록, 수정, 삭제 시 사용자 인증 검증
- 도서 추천 및 비추천 시 사용자 인증 검증
- 사용자별 추천 및 비추천 상태 조회 시 인증 검증

### 예외 처리 API 응답 규격

| 기능 | Method | Endpoint | 응답 규격 |

| 정상 도서 상세 조회 | GET | /books/{id} | 200 OK |
| 존재하지 않는 도서 조회 | GET | /books/{id} | 404 Not Found |
| 정상 도서 등록 | POST | /books | 201 Created |
| 도서 등록 유효성 검증 실패 | POST | /books | 400 Bad Request |

### 예외 처리 방식

| 구분 | 적용 기술 | 응답 규격 |

| 도서 조회 실패 | BookNotFoundException | 404 Not Found |
| 입력 데이터 검증 실패 | MethodArgumentNotValidException | 400 Bad Request |
| 전역 예외 처리 | GlobalExceptionHandler | 예외 유형별 응답 반환 |

### 트랜잭션 적용 방식

| 기능 | 적용 기술 |

| 도서 전체 조회 | @Transactional(readOnly = true) |
| 도서 상세 조회 | @Transactional(readOnly = true) |
| 도서 등록 | @Transactional |
| 도서 수정 | @Transactional |
| 도서 삭제 | @Transactional |

### 추가 API 관련 기능

- 사용자별 등록 도서 조회
- 북마크 등록, 조회 및 해제
- 회원 정보 수정 및 비밀번호 변경
- 회원 탈퇴 처리
- 사용자 프로필 사진 관리
- 리뷰 추천 관리
- 도서 장르 관리
- AI 키워드 추천 및 표지 생성

## 5. R&R (역할 및 책임)

| 담당자 | 주요 수행 업무 |

| 박채화 | API 정의서 관리, 풀스택 통합 검증, Notion 관리, README 작성 및 업데이트 |
| 이대원 | BookController, Frontend 연동, API 구현 및 사용자 권한 관리 |
| 김혜림 | Frontend UI/UX 및 CSS 디자인 개선 |
| 이준영 | BookRepository, Database 업데이트 및 수정, 서버 관리 |
| 홍혜원 | 사용자 인증 및 회원 정보 관리, 북마크 기능 구현 |
| 하원호 | BookService 구현 및 수정, 회원 1인당 도서별 추천 및 비추천 1회 제한 기능 구현 |

## 6. 트러블슈팅

### 6-1. 로그인 후 도서 등록 시 자동 로그아웃 발생

- 문제점: 로그인 후 도서 등록 버튼 클릭 시
  자동 로그아웃 및 로그인 페이지로 이동
- 해결 방법: 관련 코드 수정
- 결과: 로그인 후 도서 등록 기능 정상 이용 가능

### 6-2. 도서 등록 시 추천 수 증가 오류

- 문제점: 로그인 후 도서 등록 시 추천 수가
  증가하는 오류 발생
- 해결 방법: 관련 코드 수정
- 결과: 도서 등록 시 추천 수 증가 오류 해결

### 6-3. 다른 회원의 리뷰 수정 및 삭제 가능

- 문제점: 다른 회원이 작성한 리뷰의 수정 및
  삭제 기능 이용 가능
- 해결 방법: 리뷰 작성자가 아닌 경우
  수정 및 삭제 버튼 제거
- 결과: 다른 회원의 리뷰 수정 및 삭제 버튼 노출 제한

### 6-4. 로그인 사용자 닉네임 위치 개선

- 문제점: 로그인 사용자 닉네임이 검색 버튼과
  로그인 관련 버튼 사이에 위치
- 해결 방법: CSS 코드 수정 및 닉네임 위치 변경
- 결과: 홈페이지 제목 옆 사용자 닉네임 배치

### 6-5. 등록된 도서가 있는 회원의 탈퇴 오류

- 문제점: 회원이 등록한 도서가 존재하는 경우
  회원 탈퇴 불가능
- 해결 방법: 회원 탈퇴 시 등록 도서의 userId를
  탈퇴 회원에 해당하는 값으로 변경
- 결과: 회원 탈퇴 기능 복구 및 기존 등록 도서 유지

### 6-6. 리뷰가 등록된 도서의 삭제 오류

- 문제점: 도서에 등록된 리뷰가 존재하는 경우
  도서 삭제 불가능
- 해결 방법: 도서 삭제 시 해당 도서에 등록된
  리뷰도 함께 삭제하도록 코드 수정
- 결과: 리뷰가 등록된 도서의 삭제 오류 해결

### 6-7. 회원 정보 수정 및 비밀번호 변경 UI 개선

- 문제점: 회원 정보 수정과 비밀번호 변경 기능이
  함께 배치되어 기능 구분이 어려움
- 해결 방법: 회원 정보 수정과 비밀번호 변경 영역 분리
- 결과: 기능별 사용자 인터페이스 구분

### 6-8. 북마크 도서 상세 페이지 이동 오류

- 문제점: 마이페이지에 저장된 북마크 도서 클릭 시
  상세 페이지 이동 불가능
- 해결 방법: 관련 코드 오타 수정
- 결과: 북마크 도서 클릭 시 상세 페이지 이동 가능

### 6-9. 사용자 요청 처리 상태 확인 불가

- 문제점: 로그인, 회원 정보 수정, 비밀번호 변경,
  회원 탈퇴 시 처리 진행 상태 확인 불가
- 해결 방법: 사용자 요청 처리 과정에 로딩 기능 추가
- 결과: 사용자 요청 처리 진행 상태 확인 가능

### 6-10. 다른 회원의 도서 수정 및 삭제 가능

- 문제점: 다른 회원이 등록한 도서를 수정하거나
  삭제할 수 있는 오류 발생
- 해결 방법: userId를 활용한 작성자 여부 검증
- 결과: 작성자 기준 도서 수정 및 삭제 권한 제한

### 6-11. 비회원 도서 추천 수 증가 오류

- 문제점: 비회원이 추천 버튼을 클릭하면
  로그인 안내가 표시되지만 추천 수가 증가
- 해결 방법: 회원 및 비회원 검증 과정에서
  비회원인 경우 return 처리 추가
- 결과: 비회원의 도서 추천 수 증가 오류 해결

## 7. 주요 구현 결과

### OUTPUT (산출물)

#### Backend 

- BookNotFoundException 클래스 구현
- GlobalExceptionHandler 클래스 구현
- @Transactional 적용
- @Transactional(readOnly = true) 적용
- @RestControllerAdvice 적용
- @ExceptionHandler 적용
- 404 Not Found 예외 처리
- 400 Bad Request 예외 처리
- Server 이미지 저장소 수정 및 업데이트

#### 도서 관리

- BookRecommendService를 활용한 추천 관리
- BookNotRecommendService를 활용한 비추천 관리
- 추천 및 비추천 토글 API 구현
- 사용자별 추천 및 비추천 상태 조회 API 구현
- 회원 1인당 도서별 추천 또는 비추천 1회 제한
- 내가 등록한 도서 목록 기능
- 도서 삭제 확인창 구현
- 도서 장르 선택 기능
- 도서 목록 장르별 선택 및 최신순 정렬 기능
- 도서 카드 호버 플립 기능

#### 사용자 인증 및 권한 관리

- TokenService 기반 사용자 인증 검증
- userId 기반 작성자 여부 검증
- 다른 회원의 도서 수정 및 삭제 제한
- 비회원 도서 추천 제한
- 회원 탈퇴 시 기존 등록 도서 유지
- 회원 정보 수정 및 비밀번호 변경 기능 분리

#### 마이페이지 및 북마크

- 마이페이지 구현
- 사용자 프로필 카드 구현
- 사용자 프로필 사진 기능
- 북마크 등록 및 해제 기능
- 나의 북마크 목록 기능
- 북마크 도서 표지 이미지 표시
- 북마크 도서 상세 페이지 이동 기능

#### 리뷰 관리

- Review 관련 코드 수정 및 업데이트
- 리뷰 추천(좋아요) 기능
- 다른 회원의 리뷰 수정 및 삭제 버튼 제한
- 도서 삭제 시 관련 리뷰 삭제 처리

#### AI 표지 생성

- AI 기반 도서 표지 키워드 추천
- 해시태그 기반 추천 키워드 제공
- 키워드 추가 및 삭제 기능
- AI 표지 키워드 재추천 기능
- 이미지 품질 및 크기 선택 기능
- AI 키워드 기반 맞춤형 도서 표지 생성

#### Frontend 및 UI/UX 개선

- Home.jsx 수정 및 업데이트
- 전체 화면 여백 조정
- 홈페이지 사용자 닉네임 위치 변경
- 마이페이지 이동 버튼 구현
- 마이페이지 CSS 디자인
- 리뷰 수정 및 삭제 버튼 크기 개선
- 사용자 요청 처리 시 로딩 기능 추가
- Frontend CSS 디자인 개선

### OUTCOME (개발 성과)

- 사용자 정의 예외를 활용한 도서 조회 오류 처리
- 트랜잭션 적용을 통한 데이터 일관성 관리
- 읽기 전용 트랜잭션을 통한 조회 성능 최적화 기반 마련
- 전역 예외 처리를 통한 일관된 오류 응답 구조 구축
- HTTP 상태 코드 기반 예외 처리
- 사용자별 도서 추천 및 비추천 횟수 제한
- 사용자 인증을 통한 회원 및 비회원 권한 구분
- 사용자 식별 정보를 활용한 작성자 권한 관리
- 회원 탈퇴 이후에도 기존 등록 도서 유지
- 마이페이지를 통한 회원 정보 및 북마크 관리
- 도서 카드 호버 플립을 통한 도서 정보 미리보기 제공
- 도서 장르 선택 및 정렬을 통한 도서 탐색 기능 개선
- AI 키워드 기반 사용자 맞춤형 도서 표지 생성
- CSS 디자인 및 로딩 기능을 통한 사용자 인터페이스 개선

### 추가 확인 사항

- 추가 개발 기능에 따른 API 정의서 업데이트
- 신규 기능 및 오류 수정 이후 풀스택 통합 재검증
- 400 및 404 예외 응답 규격 확인
- 사용자별 Backend 접근 권한 검증 여부 확인

# DAY 04. AI 표지 생성 및 서비스 최종 고도화

## 1. 개요

3일차까지 구현한 Frontend 및 Backend 구조를 기반으로
OpenAI API를 활용한 AI 도서 표지 생성 기능과
Backend 이미지 저장 기능을 구현하였습니다.

AI 이미지 자체를 Database에 저장하는 기존 방식에서
이미지 파일 경로를 저장하는 방식으로 변경하여
이미지 관리 구조를 개선하였습니다.

추가적으로 사용자별 등록 도서 목록, 도서 장르 등록 및 수정,
장르별 도서 조회, 도서 미리보기, 리뷰 추천 및 비추천 기능을
구현하였습니다.

기존 기능에서 발생한 오류를 수정하고
CSS 디자인 및 프롬프트 개선을 통해
사용자 편의성과 서비스 완성도를 향상하였습니다.

### Mission 7. AI 표지 생성 흐름

#### Backend 표지 저장

- 기존 PATCH /books/{id} API를 활용한 도서 표지 수정
- BookService를 통한 도서 표지 정보 관리
- coverImageUrl을 활용한 이미지 경로 관리
- 이미지 데이터 직접 저장 방식 개선
- 이미지 파일과 Database 저장 정보 분리
- 도서 상세, 수정 및 북마크 페이지 이미지 연동

#### Frontend OpenAI 호출

- 기존 미니프로젝트의 OpenAI API 호출 코드 활용
- AI 키워드 기반 맞춤형 도서 표지 생성
- 사용자 입력 정보를 활용한 프롬프트 구성
- OpenAI API 응답 이미지 처리
- 생성된 이미지와 Backend 도서 정보 연동
- 도서 수정 페이지 AI 표지 재생성 기능 추가
- 도서 제목의 자연스러운 표현을 위한 프롬프트 개선

#### 흐름 검증

- 도서 정보 입력 및 등록
- OpenAI API를 활용한 AI 표지 생성
- 생성된 이미지의 Backend 저장
- Database 이미지 경로 저장
- 도서 목록 및 상세 페이지 이미지 출력
- 도서 수정 및 AI 표지 변경 기능 확인

### 추가 구현 기능

- 홈페이지 도서 표지 및 제목 디자인 개선
- AI 키워드 기반 맞춤형 도서 표지 생성 레이아웃 개선
- 마이페이지 내 사용자별 등록 도서 목록 추가
- 도서 장르 항목 추가
- 장르별 도서 목록 조회 기능 추가
- 도서 줄거리 및 독자 리뷰 미리보기 기능 추가
- 도서 수정 시 AI 표지 재생성 기능 추가
- 도서 수정 시 장르 변경 기능 추가
- 이미지 파일 경로 기반 저장 방식 적용
- 리뷰 추천 및 비추천 기능 추가
- ERD 추가 및 수정
- 최종 결과보고서 및 README 작성

## 2. 기술 스택

| 구분 | 기술 | 활용 목적 |

| Frontend | React | 사용자 인터페이스 구현 |
| Frontend | JavaScript | 사용자 이벤트 및 API 호출 |
| Frontend | CSS | UI/UX 디자인 개선 |
| Frontend | Vite | Frontend 개발 환경 구성 |
| Backend | Java 17 | 비즈니스 로직 구현 |
| Backend | Spring Boot | REST API 및 서버 개발 |
| Backend | Spring Data JPA | Database 연동 |
| Database | H2 Database | 도서, 회원 및 리뷰 데이터 관리 |
| AI | OpenAI API | AI 기반 도서 표지 생성 |
| AI | Prompt Engineering | 맞춤형 이미지 생성 및 품질 개선 |
| Build Tool | Gradle | Backend 빌드 및 의존성 관리 |
| API Test | Postman | API 요청 및 응답 검증 |
| IDE | IntelliJ IDEA | Backend 개발 |
| IDE | Visual Studio Code | Frontend 개발 |
| Collaboration | Git / GitHub | 소스코드 버전 관리 및 협업 |
| Collaboration | Notion | 프로젝트 일정 및 개발 내용 관리 |

## 3. 실행 방법

### 3-1. Backend 실행

IntelliJ IDEA에서 backend/Bookapp 프로젝트를 실행합니다.

BookappApplication.java를 실행하여
Backend 서버를 구동합니다.

- Backend 서버: http://localhost:8080
- 도서 전체 조회: http://localhost:8080/books
- H2 Console: http://localhost:8080/h2-console

### 3-2. Frontend 실행

프로젝트 터미널에서 frontend 폴더로 이동합니다.

```bash
cd frontend
```

필요한 패키지를 설치합니다.

```bash
npm install
```

Frontend 개발 서버를 실행합니다.

```bash
npm run dev -- --port 5173 --strictPort
```

- Frontend 서버: http://localhost:5173

### 3-3. AI 표지 생성 실행

1. 도서 등록 또는 수정 페이지 접속
2. 도서 정보 및 이미지 생성 키워드 입력
3. OpenAI API 인증 정보 설정
4. AI 도서 표지 생성
5. 생성된 이미지 확인
6. 도서 등록 또는 수정
7. 도서 목록 및 상세 페이지에서 표지 확인

※ 실제 OpenAI API Key는 보안을 위해 GitHub 저장소 및
제출용 소스코드에 포함하지 않습니다.

### 3-4. AI 표지 생성 흐름

```text
사용자 도서 정보 및 키워드 입력
              ↓
React Frontend
              ↓
OpenAI API 호출
              ↓
AI 도서 표지 이미지 생성
              ↓
Backend 이미지 파일 저장
              ↓
Database 이미지 경로 저장
              ↓
Frontend 도서 표지 출력
```

---

## 4. API 명세

### DAY 04 주요 활용 API

| 기능 | Method | Endpoint | Request Body | Response |

| 도서 전체 조회 | GET | /books | 없음 | JSON Array |
| 도서 상세 조회 | GET | /books/{id} | 없음 | JSON Object |
| 도서 등록 | POST | /books | 도서 등록 정보 | JSON Object |
| 도서 부분 수정 | PATCH | /books/{id} | 변경할 도서 정보 | JSON Object |
| 도서 표지 변경 | PATCH | /books/{id} | coverImageUrl | JSON Object |
| 도서 장르 수정 | PATCH | /books/{id} | genre | JSON Object |
| AI 표지 생성 | POST | https://api.openai.com/v1/images/generations | model, prompt 등 | JSON Object |

### AI 표지 생성 API

- API 유형: 외부 API
- HTTP Method: POST
- 활용 목적: 사용자 맞춤형 AI 도서 표지 생성

| 요청 항목 | 설명 |

| Authorization | OpenAI API 인증 정보 |
| model | 이미지 생성 모델 |
| prompt | 이미지 생성 요구사항 |
| size | 생성 이미지 크기 |
| quality | 생성 이미지 품질 |

### 이미지 저장 방식 개선

#### 기존 이미지 저장 방식

```text
AI 이미지 생성
      ↓
Data URL 변환
      ↓
Database에 이미지 데이터 저장
      ↓
Frontend 이미지 출력
```

#### 개선된 이미지 저장 방식

```text
AI 이미지 생성
      ↓
Backend 이미지 파일 저장
      ↓
Database에 이미지 경로 저장
      ↓
Frontend에서 이미지 경로를 통해 출력
```

| 구분 | 기존 방식 | 개선 방식 |

| 저장 대상 | 이미지 데이터 | 이미지 파일 경로 |
| Database | 이미지 데이터 직접 저장 | 이미지 경로 저장 |
| 데이터 크기 | 상대적으로 큼 | 상대적으로 작음 |
| 이미지 관리 | Database 중심 관리 | 이미지 파일 분리 관리 |
| 유지보수 | 이미지 데이터 관리 | 이미지 파일 및 경로 관리 |

이미지 파일과 Database 저장 정보를 분리하여
데이터 관리의 효율성과 유지보수성을 개선하였습니다.


## 5. R&R (Roles & Responsibilities)

| 이름 | 담당 역할 | 주요 수행 내용 |

|박채화 | 조장 / PM | 프로젝트 일정 관리, 업무 조율, API 명세 작성, 기능 검증 및 README 작성, Notion 관리 |
| 이대원 | 발표자 / Backend 개발 1 | Backend 기능 개발 및 최종 프로젝트 발표 |
| 김혜림 | Backend 개발 2 | Backend 기능 구현 및 데이터 연동 |
| 이준영 | Backend 개발 3 | Backend 기능 구현 및 기능 개선 |
| 홍혜원 | 서기 / AI / Frontend 연동 | 회의 내용 기록, OpenAI API 연동 및 Frontend 기능 구현 |
| 하원호 | 통합 / 예외 처리 | Frontend와 Backend 통합 및 예외 처리 |
| 공통 | 팀 협업 | GitHub 기반 소스코드 관리, 기능 검증, 트러블슈팅 및 최종 결과보고서 작성 |

## 6. 트러블슈팅 (Troubleshooting)

### 6-1. AI 표지 생성 레이아웃 문제

- 문제점: AI 키워드 기반 맞춤형 도서 표지 생성 화면의
  레이아웃 문제로 사용자 불편 발생
- 해결 방법: CSS 코드 추가 및 수정,
  이미지 생성 영역 및 사용자 입력 영역 개선,
  사용자 인터페이스 레이아웃 개선
- 개선 결과: AI 표지 생성 화면의 사용 편의성 향상,
  UI/UX 디자인 개선

### 6-2. AI 표지 이미지 내 도서 제목 표현 문제

- 문제점: AI 표지 이미지에 도서 제목이 고정된 띠 형태로
  생성되어 부자연스러운 디자인 발생
- 해결 방법: OpenAI 이미지 생성 프롬프트 수정,
  도서 제목이 이미지 전체 디자인과 자연스럽게
  어우러지도록 생성 조건 개선
- 개선 결과: AI 도서 표지 디자인의 자연스러움 향상,
  이미지 생성 결과물의 시각적 완성도 개선

### 6-3. 도서 정보 확인 과정의 사용자 불편

- 문제점: 도서의 간략한 내용 및 독자 리뷰를 확인하기 위해
  상세 페이지로 이동해야 하는 사용자 불편 발생
- 해결 방법: 도서 카드 미리보기 기능 추가,
  도서 줄거리 및 최대 3개의 독자 리뷰 제공,
  상세 페이지 이동 전 주요 정보 확인 기능 구현
- 개선 결과: 불필요한 페이지 이동 감소,
  도서 탐색 및 정보 확인 편의성 향상

### 6-4. 도서 수정 시 AI 표지 재생성 불가

- 문제점: 기존 도서 수정 페이지에서 AI 표지 이미지를
  새롭게 생성하여 변경할 수 없는 문제 발생
- 해결 방법: 도서 수정 페이지에 AI 표지 생성 기능 추가,
  새롭게 생성된 AI 표지 이미지 변경 기능 구현
- 개선 결과: 도서 수정 시 AI 표지 재생성 및 변경 가능,
  사용자 맞춤형 도서 관리 기능 강화

### 6-5. 북마크 페이지 도서 이미지 깨짐

- 문제점: 기존 Database 이미지 저장 방식으로 인해
  북마크 목록의 도서 표지 이미지 깨짐 발생
- 해결 방법: 이미지 데이터 직접 저장 방식에서
  이미지 파일 경로 저장 방식으로 변경,
  북마크 페이지 이미지 경로 연동 개선
- 개선 결과: 북마크 목록의 도서 표지 이미지 출력 문제 해결,
  이미지 관리 구조 개선

### 6-6. 도서 수정 페이지 이미지 깨짐

- 문제점: 기존 Database 이미지 저장 방식으로 인해
  도서 수정 페이지의 표지 이미지 깨짐 발생
- 해결 방법: 이미지 파일 경로 기반 저장 방식 적용,
  도서 수정 페이지 이미지 출력 방식 개선
- 개선 결과: 기존 도서 표지 이미지 정상 출력,
  도서 수정 및 표지 변경 기능 개선

### 6-7. 도서 수정 시 장르 변경 불가

- 문제점: 기존 도서 수정 페이지에 장르 변경 기능이 없어
  등록한 도서의 장르를 수정할 수 없는 문제 발생
- 해결 방법: 도서 수정 페이지에 장르 선택 기능 추가,
  변경된 장르 정보를 Backend 도서 정보에 반영
- 개선 결과: 도서 장르 수정 기능 구현,
  장르별 도서 관리 및 조회 기능 개선

## 7. 주요 구현 결과

### 7-1. OUTPUT (구현 산출물)

- OpenAI API 기반 맞춤형 도서 표지 생성 기능
- Backend 이미지 파일 저장 기능
- Database 이미지 경로 저장 구조
- 도서 등록 및 수정 페이지 AI 표지 생성 기능
- 도서 줄거리 및 독자 리뷰 미리보기 기능
- 사용자별 등록 도서 목록 조회 기능
- 도서 장르 등록 및 수정 기능
- 장르별 도서 목록 조회 기능
- 리뷰 추천 및 비추천 기능
- 홈페이지 및 주요 페이지 UI/UX 개선
- 최종 ERD 작성
- 최종 README 작성
- 최종 프로젝트 결과보고서 작성

### 7-2. OUTCOME (기대효과)

| 구분 | 기대 효과 |

| AI 활용 | 사용자 맞춤형 도서 표지 생성 |
| 사용자 편의성 | 도서 미리보기 및 장르별 조회를 통한 탐색 편의성 향상 |
| 데이터 관리 | 이미지 파일과 Database 저장 정보 분리를 통한 관리 효율화 |
| 서비스 안정성 | 이미지 출력 오류 개선을 통한 서비스 안정성 향상 |
| 서비스 확장성 | 도서 장르 및 리뷰 평가 기능을 통한 서비스 확장 |
| UI/UX | 직관적이고 일관된 사용자 인터페이스 제공 |
| 개발 역량 | Frontend, Backend, Database 및 AI API 통합 개발 경험 확보 |
| 협업 역량 | GitHub 기반 소스코드 관리 및 팀 단위 개발 경험 확보 |

### 7-3. 최종 프로젝트 성과

미니프로젝트 4에서 Frontend 중심으로 구현한
도서 관리 서비스를 Spring Boot 기반 Backend 및
Database와 연동하여 Full Stack 웹 서비스로
발전시켰습니다.

도서 관리, 회원 관리, 리뷰, 북마크 등의 주요 기능과
OpenAI API 기반 맞춤형 도서 표지 생성 기능을 결합하여
사용자 중심의 도서 관리 서비스를 구현하였습니다.

또한 API 연동, 사용자 정의 예외 처리, 트랜잭션,
이미지 저장 방식 및 UI/UX 개선을 통해
서비스의 안정성과 완성도를 향상하였습니다.

GitHub를 활용한 협업 과정에서 소스코드 버전 관리,
역할 분담, 문제 해결 및 문서화 경험을 확보하였습니다.

### 7-4. 향후 개선 방향

- OpenAI API 호출의 Backend 이전 및 API Key 보안 강화
- 이미지 파일 저장 및 관리 구조 고도화
- 공용 Database 및 서버 배포 환경 구축
- AI 이미지 생성 실패 및 예외 처리 강화
- 사용자 취향 기반 AI 도서 추천 기능 확장
- 자동화 테스트를 통한 서비스 안정성 강화
