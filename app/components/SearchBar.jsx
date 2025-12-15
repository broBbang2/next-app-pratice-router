"use client";

export default function SearchBar({ value, onChange }) {
  return (
    <div style={{ margin: "12px 0" }}>
      <input
        placeholder="검색어 입력 (제목/내용)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="muted" style={{ marginTop: 6 }}>
        API로 검색(q=...) 요청함
      </div>
    </div>
  );
}
