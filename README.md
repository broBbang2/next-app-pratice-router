## Next Practice

Next.js App Router 기능 연습용 프로젝트입니다. Route Handler API, 검색, 다이내믹 라우팅, Client Component(좋아요 버튼) 동작을 한 번에 테스트합니다.

### 주요 기능
- 게시글 목록: `/posts`에서 카드 형태로 표시, 좋아요 수 내림차순 정렬
- 검색: 입력 시 `/api/posts?q=검색어` 호출, 제목/내용 포함 키워드 필터
- 좋아요: Client Component(`LikeButton`)로 로컬에서 카운트 증가
- 상세 페이지: `/posts/[id]`에서 단건 조회 및 좋아요 버튼 표시
- API: `app/api/posts/route.js` Route Handler에서 검색 로직 제공

### 실행 방법
```bash
npm install
npm run dev
# 브라우저에서 http://localhost:3000
```

### 파일 구조
- `app/page.jsx`: 홈
- `app/posts/page.jsx`: 게시글 목록 + 검색 UI
- `app/posts/[id]/page.jsx`: 상세 페이지
- `app/api/posts/route.js`: 게시글 검색 API
- `app/lib/posts.service.js`: 데이터 필터/정렬 로직
- `app/components/*`: Header, PostCard, SearchBar, LikeButton
