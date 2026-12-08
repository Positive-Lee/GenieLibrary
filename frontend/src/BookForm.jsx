import './BookForm.css';
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createBook } from "../components/books";

const IMAGE_API_URL = "https://api.openai.com/v1/images/generations";

const COVER_COUNT = 3;
const COVER_SIZES = [
    { value: "1024x1536", label: "기본 (1024x1536)" },
    { value: "768x1152", label: "작게 (768x1152)" },
];

const GENRES = [
    "소설", "동화", "호러", "SF", "판타지", "추리", "로맨스", "에세이", "교육", "기타"
];


// 입력칸별 글자 수 제한
const LIMITS = {
    title: { min: 1, max: 50 },
    author: { min: 1, max: 20 },
    content: { min: 5, max: 1000 },
};

// 입력값을 검사
const validateBook = (title, author, content, genre) => {
    const errors = {};

    if (!title.trim()) errors.title = "제목을 입력하세요.";
    else if (title.trim().length > LIMITS.title.max) errors.title = `제목은 ${LIMITS.title.max}자 이하로 입력하세요.`;

    if (!author.trim()) errors.author = "글쓴이를 입력하세요.";
    else if (author.trim().length > LIMITS.author.max) errors.author = `글쓴이는 ${LIMITS.author.max}자 이하로 입력하세요.`;

    if (!content.trim()) errors.content = "줄거리를 입력하세요.";
    else if (content.trim().length < LIMITS.content.min) errors.content = `줄거리는 ${LIMITS.content.min}자 이상 입력하세요.`;
    else if (content.trim().length > LIMITS.content.max) errors.content = `줄거리는 ${LIMITS.content.max}자 이하로 입력하세요.`;

    if(!genre) errors.genre = "장르를 선택하세요.";

    return errors;
};

const CHAT_API_URL = "https://api.openai.com/v1/chat/completions";
const TAG_MODEL = "gpt-4o-mini";   
const TAG_COUNT = 8;

// [프롬프트 1] 제목 + 장르 + 줄거리 → 표지 키워드 추천
const makeTagPrompt = (title, genre, content) =>
    `다음 책의 표지 이미지를 만들기 위한 키워드를 추천해 주세요.
책 제목: "${title}"
장르: ${genre || "미정"}
줄거리: ${content}
조건:
- 표지 그림에 바로 쓸 수 있는 시각적인 키워드 ${TAG_COUNT}개
- 분위기, 색감, 배경/장소, 핵심 소재, 그림 스타일을 골고루 섞기
- 각 키워드는 2~10글자의 짧은 한국어 명사구, # 기호 없이
- 반드시 {"tags": ["키워드1", "키워드2"]} 형식의 JSON으로만 답하기`;

// [프롬프트 2] 제목 + 줄거리 + 태그 → 표지 이미지 
const makeImagePrompt = (title, content, tags) =>
    `세로 2:3 비율의 책 표지 일러스트를 만들어 주세요.
줄거리: ${content}
표지 키워드: ${tags.map((t) => `#${t}`).join(" ")}
위 키워드를 모두 반영해서 이야기의 핵심을 하나의 인상적인 장면으로 표현해 주세요.
후보마다 구도와 색감을 조금씩 다르게 해 주세요.
한 장의 이미지에는 표지 하나만 그려 주세요.

[제목 표기 규칙 - 모든 후보에 똑같이 적용]
- 이미지 맨 위쪽 가로 띠 영역(위에서부터 높이의 약 15%)에 책 제목 "${title}"을 한 번만 적어 주세요.
- 가운데 정렬, 굵은 고딕체(산세리프), 흰색 글자, 글자 뒤에 반투명 검은색 가로 띠.
- 한 줄로 적고 길면 두 줄까지만. 철자는 위에 적은 그대로 정확하게.
- 제목 외의 글자(저자명, 부제, 해시태그, 로고, 워터마크)는 넣지 마세요.`;

// 태그 추천 요청 (텍스트 AI)
async function requestTags(apiKey, title, genre, content) {
    const res = await fetch(CHAT_API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
            model: TAG_MODEL,
            messages: [{ role: "user", content: makeTagPrompt(title, genre, content) }],
            response_format: { type: "json_object" },   // JSON으로만 답하게 강제
        }),
    });

    if (res.status === 401) throw new Error("API Key가 올바르지 않아요.");
    if (res.status === 429) throw new Error("요청이 많거나 사용 한도를 넘었어요. 잠시 후 다시 시도하세요.");
    if (!res.ok) throw new Error(`태그 추천 실패 (${res.status})`);

    const data = await res.json();
    const text = data.choices?.[0]?.message?.content || "";

    let tags;
    try {
        tags = JSON.parse(text).tags;
    } catch {
        throw new Error("추천 태그를 읽지 못했어요. 다시 시도하세요.");
    }
    if (!Array.isArray(tags) || tags.length === 0) throw new Error("추천 태그가 비어 있어요.");

   
    return [...new Set(tags.map((t) => String(t).replace(/^#/, "").trim()).filter(Boolean))].slice(0, TAG_COUNT);
}

// GPT Image 호출
async function requestCovers(apiKey, prompt, quality, size) {
    const res = await fetch(IMAGE_API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
            model: "gpt-image-2",
            prompt,
            n: COVER_COUNT,
            size,
            quality,
            output_format: "webp",
            output_compression:70,
        }),
    });

    if (res.status === 401) throw new Error("API Key가 올바르지 않아요.");
    if (res.status === 429) throw new Error("요청이 많거나 사용 한도를 넘었어요. 잠시 후 다시 시도하세요.");
    if (!res.ok) throw new Error(`표지 생성 실패 (${res.status})`);

    const data = await res.json();
    const images = data.data || [];
    if (images.length === 0) throw new Error("응답에서 이미지를 찾지 못했어요.");

    return images.map((img) => `data:image/webp;base64,${img.b64_json}`);
}

function BookForm() {

    const navigate = useNavigate();

    // 도서 입력값 (제목, 저자, 줄거리)
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [content, setContent] = useState("");
    const [genre, setGenre] = useState("");

    // 표지 생성 옵션
    const [apiKey, setApiKey] = useState("");
    const [quality, setQuality] = useState("low");
    const [size, setSize] = useState("1024x1536");

    // 표지 키워드(태그)
    const [tags, setTags] = useState([]);
    const [tagInput, setTagInput] = useState("");
    const [tagLoading, setTagLoading] = useState(false);
    const [tagBoxOpen, setTagBoxOpen] = useState(false);   // 다 지워도 상자는 남게

    // 생성된 후보 표지 목록
    const [candidates, setCandidates] = useState([]);
    const [selectedIndex, setSelectedIndex] = useState(null);

    // 직접 업로드한 이미지
    const [uploadedImage, setUploadedImage] = useState("");
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    // 입력칸별 에러 메시지 { title, author, content }
    const [fieldErrors, setFieldErrors] = useState({});

    // 입력칸 값을 바꾸면 그 칸의 에러 메시지만 지움 (객체 spread로 나머지는 유지)
    const clearFieldError = (name) => {
        setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    };

    // 유효성 검사 실행 → 에러가 있으면 화면에 표시하고 false 반환
    const checkValid = () => {
        const errors = validateBook(title, author, content, genre);
        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const coverImageUrl =
    selectedIndex !== null
        ? candidates[selectedIndex]
        : uploadedImage;

    // 이미지 파일 처리
    const handleImageFile = (file) => {
        if (!file) return;

        // 이미지 파일인지 확인
        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            setError("JPG, PNG, WEBP 이미지만 업로드할 수 있습니다.");
            return;
        }

        // 파일 크기 제한 (5MB)
        if (file.size > 5 * 1024 * 1024) {
            setError("이미지 크기는 5MB 이하여야 합니다.");
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            setUploadedImage(reader.result);

            // AI 표지 선택 해제
            setSelectedIndex(null);
            setError("");
        };

        reader.onerror = () => {
            setError("이미지를 읽는 중 오류가 발생했습니다.");
        };

        reader.readAsDataURL(file);
    };

    // 드래그 앤 드롭
    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);

        const file = e.dataTransfer.files[0];
        handleImageFile(file);
    };

    // 파일 선택
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        handleImageFile(file);

        e.target.value = "";
    };

    // 1단계: AI 태그 추천
    const handleRecommendTags = async () => {
        if (!title.trim() || content.trim().length < LIMITS.content.min) {
            checkValid();
            setError("제목과 줄거리를 먼저 입력하세요.");
            return;
        }
        if (!apiKey.trim()) {
            setError("OpenAI API Key를 입력하세요.");
            return;
        }

        setTagLoading(true);
        setError("");
        try {
            const result = await requestTags(apiKey.trim(), title.trim(), genre, content.trim());
            setTags(result);
            setTagBoxOpen(true);
        } catch (err) {
            setError(err.message);
            console.error(err);
        } finally {
            setTagLoading(false);
        }
    };

    // 태그 삭제 (×)
    const removeTag = (index) => {
        setTags((prev) => prev.filter((_, i) => i !== index));
    };

    // 태그 직접 추가
    const addTag = () => {
        const value = tagInput.replace(/^#/, "").trim();
        if (!value) return;
        if (tags.includes(value)) {
            setError("이미 있는 키워드예요.");
            return;
        }
        if (tags.length >= 10) {
            setError("키워드는 10개까지 넣을 수 있어요.");
            return;
        }
        setTags((prev) => [...prev, value]);
        setTagInput("");
        setError("");
    };

    // 2단계: 태그로 표지 생성
    const handleGenerate = async () => {
        if (!checkValid()) {
            setError("입력 내용을 먼저 확인하세요.");
            return;
        }
        if (!apiKey.trim()) {
            setError("OpenAI API Key를 입력하세요.");
            return;
        }
        if (tags.length === 0) {
            setError("키워드를 먼저 추천받거나 추가하세요.");
            return;
        }
        if (!window.confirm(`표지 생성시에 OpenAI 사용 요금이 발생합니다.`)) {
            return;
        }

        setLoading(true);
        setError("");
        setCandidates([]);
        setSelectedIndex(null);

        try {
            const urls = await requestCovers(apiKey.trim(), makeImagePrompt(title.trim(), content.trim(), tags), quality, size);
            setCandidates(urls);
        } catch (err) {
            setError(err.message);
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // 표지 선택
    const handleSelect = (i) => {
    setSelectedIndex(i);
    setUploadedImage("");
    setError("");
    };


    // 등록 버튼
    const handleClick = async () => {

        if (!checkValid()) {
            setError("입력 내용을 먼저 확인하세요.");
            return;
        }

        if (!coverImageUrl) {
            setError(candidates.length > 0 ? "표지 후보 중 하나를 선택하세요." : "표지를 먼저 생성하세요.");
            return;
        }

        const newBook = {
            title: title.trim(),
            author: author.trim(),
            genre: genre,
            content: content.trim(),
            coverImageUrl,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            recommend: 0,
            notRecommend: 0
        };

        try {
            const saved = await createBook(newBook);
            if (!saved || !saved.id) throw new Error("등록 실패");

            navigate("/");
        } catch (err) {
            alert("등록에 실패했어요.");
            console.error(err);
        }
    }

    const handleCancel = () => {
        navigate("/");
    }

    return (
        <section className="book-form" style={{ textAlign: "center" }}>

            {/* maxLength : 최대 글자 수 이상은 입력 자체가 안 됨 / 아래에 글자 수와 에러 메시지 표시 */}
            <div>
                <input
                    value={title}
                    onChange={(e) => { setTitle(e.target.value); clearFieldError("title"); }}
                    maxLength={LIMITS.title.max}
                    placeholder="제목을 입력하세요" />
                <small> {title.length}/{LIMITS.title.max}</small>
                {fieldErrors.title && <p style={{ color: "red" }}>{fieldErrors.title}</p>}
            </div>

            <div>
                <input
                    value={author}
                    onChange={(e) => { setAuthor(e.target.value); clearFieldError("author"); }}
                    maxLength={LIMITS.author.max}
                    placeholder="글쓴이" />
                <small> {author.length}/{LIMITS.author.max}</small>
                {fieldErrors.author && <p style={{ color: "red" }}>{fieldErrors.author}</p>}
            </div>

            <div>
                <select
                name="genre"
                value={genre}
                onChange={(e) => {
                    setGenre(e.target.value);
                    clearFieldError("genre");
                }} >
                    <option value="">장르를 선택하세요.</option>

                    {GENRES.map((g) => (
                        <option key={g} value={g}>{g}</option>
                    ))}
                </select>

                {fieldErrors.genre && (
                    <p style={{color: "red"}}>{fieldErrors.genre}</p>
                )}
            </div>

            <div>
                <textarea
                    value={content}
                    onChange={(e) => { setContent(e.target.value); clearFieldError("content"); }}
                    maxLength={LIMITS.content.max}
                    placeholder={`요약 (도서 내용, ${LIMITS.content.min}자 이상)`}
                    rows={6} />
                <small> {content.length}/{LIMITS.content.max}</small>
                {fieldErrors.content && <p style={{ color: "red" }}>{fieldErrors.content}</p>}
            </div>


            {/* 직접 이미지 업로드 */}
            <div className="image-upload-section">
                <h3>표지 이미지 업로드</h3>

                <div
                    className={`image-drop-zone ${isDragging ? "dragging" : ""}`}
                    onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                    }}
                    onDragLeave={(e) => {
                        e.preventDefault();
                        setIsDragging(false);
                    }}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleFileChange}
                        style={{ display: "none" }}
                    />

                    {uploadedImage ? (
                        <div className="uploaded-preview">
                            <img src={uploadedImage} alt="업로드한 표지" />
                            <p>이미지를 변경하려면 클릭하세요.</p>
                        </div>
                    ) : (
                        <div className="upload-placeholder">
                            <p>📁 이미지를 여기에 드래그하세요.</p>
                            <p>또는 클릭해서 파일을 선택하세요.</p>
                            <small>JPG, PNG, WEBP / 최대 5MB</small>
                        </div>
                    )}
                </div>
            </div>


            <div className="ai-cover">
                <h3>AI 표지 생성</h3>

                <div>
                    <input
                        type="password"
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        placeholder="OpenAI API Key (sk-...)" />
                </div>

                <div>
                    <select value={quality} onChange={(e) => setQuality(e.target.value)}>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>
                <div>
                    <select value={size} onChange={(e) => setSize(e.target.value)}>
                        {COVER_SIZES.map((s) => (
                            <option key={s.value} value={s.value}>{s.label}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <button type="button" onClick={handleRecommendTags} disabled={loading || tagLoading}>
                        {tagLoading ? "태그 추천 중..." : tagBoxOpen ? "태그 다시 추천" : "AI 태그 추천"}
                    </button>
                </div>

                {tagBoxOpen && (
                    <div className="tag-box">
                        <div className="tag-box-header">
                            <strong>AI 추천 표지 키워드</strong>
                            <p>원하는 키워드는 남기고, 마음에 들지 않는 키워드는 삭제해 보세요.</p>
                        </div>

                        <div className="tag-list">
                            {tags.map((t, i) => (
                                <span key={t} className="tag-chip">
                                    #{t}
                                    <button type="button" onClick={() => removeTag(i)} aria-label={`${t} 삭제`}>×</button>
                                </span>
                            ))}
                        </div>

                        <div className="tag-add">
                            <input
                                value={tagInput}
                                onChange={(e) => setTagInput(e.target.value)}
                                onKeyDown={(e) => {
                                    // 한글 조합 중 Enter는 무시 (글자 두 번 들어가는 문제 방지)
                                    if (e.key === "Enter" && !e.nativeEvent.isComposing) addTag();
                                }}
                                maxLength={20}
                                placeholder="추가할 키워드 입력" />
                            <button type="button" onClick={addTag}>추가</button>
                        </div>

                        <button
                            type="button"
                            className="tag-generate-btn"
                            onClick={() => handleGenerate()}
                            disabled={loading || tags.length === 0}>
                            {loading ? "생성 중..." : candidates.length > 0 ? "이 키워드로 다시 만들기" : "이 키워드로 표지 만들기"}
                        </button>
                    </div>
                )}

                {error && <p style={{ color: "red" }}>{error}</p>}

                <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
                    {candidates.map((url, i) => (
                        <div key={i} onClick={() => handleSelect(i)} style={{ cursor: "pointer", textAlign: "center" }}>
                            <img
                                src={url}
                                alt={`후보 ${i + 1}`}
                                style={{
                                    width: 150,
                                    border: selectedIndex === i ? "4px solid #ff1fae" : "4px solid transparent",
                                    borderRadius: 6,
                                }} />
                            <p>후보 {i + 1}{selectedIndex === i ? " ✔" : ""}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <button onClick={() => handleClick()} disabled={loading}>
                    등록</button>

                <button onClick={() => handleCancel()}>
                    취소</button>
            </div>
        </section>
    );
}

export default BookForm;
