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
3. application,yml에 Backend 환경을 설정.
4. IntelliJ에서 BookappApplication을 실행.

### 서버 환경 설정

| 항목 | 설정 |

| Frontend | http://localhost:5173 |
| Backend | http://localhost:8080 |
| H2 Console | http://localhost:8080/h2-console |
| JPA ddl-auto | create |
| CORS 허용 주소 | http://localhost:5173 |

## API 명세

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
| 김혜림 | API 정의서 작성 및 css UI 디자인 |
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
- 확인 원인: 팀원별 Gradel JVM  버전 불일치
- 해결 방법: Gradel JVM을 Oracle OpenJDK 17.0.12로 통일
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
- CROS 설정
- Notion 및 GitHub 협업 환경

### OUTCOME (개발 성과)

- 기존 Frontend 구조 분석을 통한 Backend 개발 방햔 수립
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
회원 탈퇴 밒 사용자별 권한 관리 기능을 구현하였습니다.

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
- @Vaild 및 @NotBlank를 활용한 유효성 검증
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
| QRM | Spring Data JPA, JpaRepository |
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

1. Postmand을 실행.
2. HTTP Method 및 API Endpoint를 설정.
3. 요청 데이터를 입력하고 API 요청을 전송.
4. HTTP Status Code 및 Response Body를 확인.
5. React 화면에서 기능 동작을 확인.

## 4. API 먕세

### 도서 CRUD API 

| 기능 | Method | Endpoint | 정상 응답 규격 |

| 도서 전체 조회 | GET | /books | 200 ok |
| 도서 상세 조회 | GET | /books/{id} | 200 ok |
| 도서 등록 | POST | /books | 201 Created |
| 도서 수정 | PATCH | /books/{id} | 200 ok |
| 도서 삭제 | DELETE | /books/{id} | 204 No Content |

### API 구현 방식

- GET: 도서 전체 목록 및 상세 정보 조회
- POST: 신규 도서 등록 및 입력 데이터 유효성 검증
- PATCH: 요청받은 필드 중 null이 아닌 데이터만 수정
- DELETE: 도서 삭제 및 응답 본문 없이 상태 코드 변환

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

