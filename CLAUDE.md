# lumora.tools — Claude Code 작업 규칙

래원(Park Ra One)의 개인 사이트. 주소 **https://www.lumora.tools** (`lumora.tools`는 www로 넘어감).
작업을 부탁받으면 **이 파일을 먼저 지키고**, 도구 화면을 만들거나 고칠 때는 `TOOL_GUIDELINES.md`(디자인 · 새 도구 만드는 법)도 같이 본다.
대화와 설명은 **한국어**, 사이트 화면 글은 **영어** (아래 "언어").

## 1. 사이트가 무엇인가 (판단 기준)

| 부분 | 내용 | 주소 |
| --- | --- | --- |
| **도구 (중심)** | 브라우저에서 바로 도는 무료 도구 15개 (PDF 만들기 · 합치기 · 변환, 이미지 변환 · 압축, HEIC, ICO, JSON, Markdown, 그라디언트, 색 추출, 바코드, 사이즈 변환, 운동 캔버스). 파일을 서버에 올리지 않는다 | `/utilities`, `/utilities/{slug}` |
| **앱** | **두쿠아리움**(할 일로 키우는 네온 어항, 안드로이드 · 아이폰) → **Code Tiara**(집중용 할 일 앱, Mac · Windows) 순서. 두쿠아리움 페이지는 **앱의 공식 홈페이지**(인스타 프로필 링크 · 스토어 웹사이트 칸에 쓰는 곳, 한 · 영) | `/doquarium(/ko)`, `/code-tiara` |
| **저널** | 쉼 · 고요함 · 종이 노트 · AI에 대한 개인 에세이 | `/journal`, `/journal/{id}` |
| **소개** | "Less friction, More focus" 만드는 사람 | `/about` |
| **두쿠아리움 문서** | 개인정보처리방침 · 계정 삭제 안내 (한 · 영) | `/doquarium/privacy(/ko)`, `/doquarium/delete-account(/ko)` |
| **웹에서 보는 두쿠아리움** | 로그인해서 할 일 보기 · 적기 · 끝내기 · 카테고리 · 마감일 · 한 달 달력 (한 · 영) | `/doquarium/app(/ko)` |

- 사이트가 **"물고기 앱 사이트"는 아니다**. 홈 · 공통 문구는 "브라우저에서 도는 무료 도구 모음 + 래원의 앱 · 글"로 쓴다 (래원 2026-10-18)
- **두쿠아리움이 맨 앞** (래원 결정 2026-10-10): 위 메뉴 첫 칸(청록 + 물고기 아이콘), 홈 카드는 Code Tiara 위, 도구 목록의 대표 칸 · 검색(Ctrl+K) 추천도 두쿠아리움 먼저
- 분위기: 어두운 글래스 + 은은한 네온. 사이트 기본색은 보라 · 핑크(`lumora-highlight` · `lumora-accent`), **두쿠아리움 부분만 청록 `#3ef2ff`**

## 2. 언어

- 화면에 보이는 글(버튼 · 제목 · 설명 · 알림 · `aria-label` · 블로그 글)은 **자연스러운 영어만** (`GEMINI.md`, `TOOL_GUIDELINES.md`)
- 예외 (한국어판을 따로 둔 곳): 두쿠아리움 홈페이지 · 방침 · 계정 삭제 안내 · 웹 할 일 `/ko` (한국 사용자 · 한국 법 · 한국 친구들), 운동 캔버스 `/utilities/workout-canvas/ko`
- 코드 주석 · 래원에게 하는 설명은 한국어 가능. 커밋 메시지는 영어 (`feat:` `fix:` `perf:` `chore:` …)
- 두쿠아리움 용어는 앱과 똑같이: 난이도 **Relaxed · Intense** (예전 Easy · Hard 아님), 등급 **Common · Rare · Mystic · Legendary**, 생물 이름은 앱 번역 파일(doquarium 레포 `lib/l10n/app_en.arb`) 기준

## 3. 코드 지도

| 무엇 | 어디 |
| --- | --- |
| 화면 전환 · 주소 | `src/App.tsx`: `URL_TO_VIEW` · `VIEW_TO_URL` · `LANG_PAGES`(언어 하위 주소가 있는 페이지) · `viewFromPath` |
| 위 메뉴 · 검색 창 · 푸터 | `src/components/GNB.tsx` · `CommandPalette.tsx` · `SiteFooter.tsx` (한국어 페이지에선 한국어) · 없는 주소 `NotFoundView.tsx` |
| 도구 목록 데이터 | `src/data/tools.ts` (이름 · slug · 설명 · 아이콘 · 사용법) |
| 도구 화면 연결 | `src/components/ToolDetailView.tsx` (도구마다 `lazy()`로 따로 불러옴) |
| 도구 카드 아이콘 | `src/components/ToolCard.tsx`의 `TOOL_ICONS` |
| 저널 글 | `src/data/posts/*.ts` |
| 두쿠아리움 홈페이지 | 화면 `src/components/DoquariumView.tsx` (언어 · 제목 · 진짜 주소를 스스로 정함) · 글 **`src/data/doquariumHome.ts`** (한 · 영, 원본은 doquarium 레포 docs/14 "스토어 등록정보 문구") · 그림 `public/media/doquarium/site/` (바다 바탕 · 영상 둘레 생물 · 언어마다 기능 폰 그림 6장, 만드는 곳 doquarium 레포 `design/brand/site/make_site.py`) · 홍보 영상 `DoquariumReel.tsx` (언어마다 `public/media/doquarium-reel-{en,ko}.mp4`, 원본은 래원의 스토어 미리보기 영상 `doquarium-store-{en,ko}`) |
| 웹에서 보는 두쿠아리움 (로그인 · 할 일) | `src/doquarium-app/` (`/doquarium/app(/ko)`, App에서 `lazy()`라 그 페이지를 열 때만 Firebase를 받는다): `firebase.ts`(웹 앱 "lumora.tools web" 설정 · 구글 · 애플 로그인 · 백업 실시간 읽기 · 우편함 쪽지 넣기 · `WEB_WRITES` 스위치, 사람마다는 `MIN_APP_BUILD`) · `backup.ts`(앱 백업 `backups/{uid}`를 어항 · 할 일 · 카테고리로 읽기 + 아직 안 간 쪽지 얹어 보기 `applyNotes` + 썩음 `rotLevel`(앱 rot.dart) + 느긋 어항 반복 새로고침 `refreshRepeats`(앱 repeat_refresh.dart), 앱의 todo.dart · tank.dart · inbox_service.dart와 같게) · `DoquariumAppView.tsx`(화면 · 한영 글) · `MonthView.tsx`(월별 달력) |
| 홈 카드의 네온 어항 그림 | `src/components/NeonTank.tsx` (화면 밖에서 멈추기는 `src/lib/usePauseOffscreen.ts`) |
| 영상 · 큰 파일 | `public/media/` (웹용으로 줄인 것만) |
| 두쿠아리움 방침 · 삭제 안내 글 | `src/data/doquarium.ts` (원본) + 화면 `DoquariumDocView.tsx` (섹션에 `links`로 버튼) |
| 스토어 주소 · 배지 | `src/data/doquarium.ts`의 `PLAY_URL` · `APP_STORE_URL`, 버튼은 `src/components/StoreBadges.tsx` (흰 버튼 + 진짜 스토어 로고, 두 버튼 크기 같게, 한 · 영) |
| 옛 주소 넘기기 | `vercel.json`의 `redirects` (`/doquarium/beta(/ko)` → `/doquarium(/ko)`) |
| 검색용 제목 · 설명 · 진짜 주소 | `src/seo.ts` |
| 사이트맵 · 로봇 | `public/sitemap.xml` · `public/robots.txt` |

## 4. 새로 만들 때 체크리스트

**새 페이지**
1. `App.tsx`에 view 이름 · 주소 (`URL_TO_VIEW` · `VIEW_TO_URL`, 언어판이 있으면 `LANG_PAGES`)
2. 들어갈 길: 위 메뉴(`GNB.tsx`) · 푸터 · 검색 창(`CommandPalette.tsx`의 `PAGE_ITEMS`) 중 맞는 곳
3. `src/seo.ts`의 `PAGES`에 제목 · 설명 (그 페이지에 실제로 있는 내용으로, 과장 X)
4. `public/sitemap.xml`에 `https://www.lumora.tools/…` 한 줄

**새 도구** (`TOOL_GUIDELINES.md` "How to Add a New Tool" + 아래)
1. `src/data/tools.ts`에 항목 (slug 꼭)
2. `src/tools/새도구.tsx` 만들고 `ToolDetailView.tsx`에 **`lazy(() => import(...))`**로 연결
3. 아이콘을 `ToolCard.tsx`의 `TOOL_ICONS`에 더하기 (안 더하면 카드에 아이콘이 안 나옴)
4. 검색 제목은 `seo.ts`가 이름 · 설명으로 저절로 만든다. `sitemap.xml`에 주소 한 줄

**새 저널 글**: `src/data/posts/`에 파일 + `index.ts` 목록, `sitemap.xml`에 `/journal/{id}`

## 5. 검색 · 방문자 분석 (2026-10-18 설정)

- **페이지 제목 · 설명 · 진짜 주소(canonical)**: `src/seo.ts`. 진짜 주소는 언제나 `https://www.lumora.tools` + 지금 경로 (www 없는 주소와 하나로 보이게). `index.html`에 진짜 주소를 고정으로 넣지 않는다 (모든 페이지가 홈을 가리키게 됨)
- **Google Search Console**: `raonepark@gmail.com` 계정에 `https://www.lumora.tools/` 등록 · 사이트맵 제출. `index.html`의 `google-site-verification` 줄은 **지우면 인증이 풀린다**
- **방문자 수**: Vercel Web Analytics (`@vercel/analytics`, `src/main.tsx`의 `<Analytics />`). 쿠키 없음 · 사람 구별 안 함. 그래서 홈 문구가 "No cookies, no file uploads"다. 쿠키 쓰는 분석(구글 애널리틱스 등) · 광고를 넣으려면 **먼저 래원에게 묻고** 이 문구도 고친다
- 아직: www 없는 주소 → www 넘어가기가 307(잠깐 이사)이라 Vercel 도메인 설정에서 308로 바꾸면 좋다 (래원 · Vercel 화면) · 네이버 서치어드바이저 등록

## 6. 빠르게 유지하기 (2026-10-10 느려짐 고친 뒤 규칙)

- **lucide 아이콘은 이름으로 하나씩** import. `import * as Icons from 'lucide-react'` 금지 (아이콘 1,400개가 전부 실려 첫 파일이 3MB가 됐었다)
- **무거운 라이브러리(PDF · 이미지 · 바코드 등)는 도구 파일 안에서만** 쓴다. 도구는 `lazy()`라 그 도구를 열 때만 받는다. 홈 · 공통 컴포넌트에서 import하지 않는다
- **끝없이 도는 애니메이션 X**: 카드 반짝임은 마우스를 올렸을 때만(`.group:hover .shimmer-effect`). 움직이는 SVG는 `usePauseOffscreen`(`src/lib/usePauseOffscreen.ts`)으로 화면 밖에서 멈춘다
- **SVG 빛 번짐 필터는 그룹에 한 번**. 선마다 `feGaussianBlur`를 걸지 않는다 (매 프레임 수십 번 다시 계산)
- 마우스 따라가는 효과는 React 상태 대신 `ref` + `requestAnimationFrame` + `transform` (blend mode X)
- 빌드 후 첫 파일(`dist/assets/index-*.js`)이 크게 늘었으면 이유를 찾는다 (지금 약 560KB)
- **영상은 웹용으로 줄여서** `public/media/`에: 720px 폭 · 30fps · H.264 `-crf 27 -movflags +faststart` · AAC 96k (30초 영상이 약 1.5MB). 원본은 레포에 넣지 않는다. 화면에 보일 때만 불러와 소리 없이 재생, 벗어나면 멈춤, 소리는 버튼으로 (`DoquariumReel.tsx`). 처음엔 정지 화면(poster)만

## 7. 두쿠아리움 방침 · 계정 삭제 안내

- 글의 원본은 **`src/data/doquarium.ts`**. 앱 기획 쪽 기록은 doquarium 레포 `docs/19 개인정보처리방침·계정 삭제.md`
- 앱에 서버로 보내는 정보가 새로 생기면 docs/19 **"사이트에 반영할 것"** 칸에 쌓이고, 래원이 "반영해줘" 하면:
  1. **노트만 믿지 말고 앱 코드로 확인** (doquarium 레포 `firestore.rules` · `lib/services/` · `functions/`). 노트에 없는 저장(예: 콕 알림 `pushLog`)이 있으면 래원에게 알리고 보관 기간부터 정한다
  2. 한 · 영 둘 다, 방침 + 계정 삭제 안내 둘 다
  3. "혼자 쓰면 아무것도 안 보낸다" · "계정과 이어진 것은 안 남는다" 같은 **문장이 아직 맞는지** 다시 본다
  4. **시행일(`effectiveDate`)은 그대로, `lastUpdated`(최근 수정일)만** 오늘로
  5. 반영 뒤 docs/19 맨 위 "사이트 반영 현황" 표에 한 줄 + 커밋 번호, "사이트에 반영할 것"은 비운다. Play "데이터 보안" 답안지도 고칠 게 있으면 docs/19에 🆕로 적고 래원에게 (Play Console은 래원이 직접)
- 보호책임자: Park Ra One · 문의 doquarium@gmail.com

## 8. 올리기 · 확인

1. `npm run lint` (= `tsc --noEmit`) → `npm run build` 둘 다 통과
2. 눈으로 확인: `npx vite --port=3000` → 브라우저로 바뀐 페이지 (모바일 너비도)
3. `main`에 커밋 · 푸시하면 **Vercel이 저절로 배포**한다 (레포 `roparkinfiniq/lumora.tools`)
   - 푸시 전 `git pull --rebase` (다른 곳에서 Code Tiara 다운로드 주소 등을 고치는 커밋이 올라올 때가 있다)
   - 배포 상태: `https://api.github.com/repos/roparkinfiniq/lumora.tools/commits/{커밋}/status`의 "Vercel"이 `success`가 될 때까지 (보통 1~3분, 가끔 10분)
   - 실제 사이트에 바뀐 글이 있는지 `https://www.lumora.tools`의 JS 파일에서 확인한 뒤 "반영됐다"고 말한다
4. 래원에게: 무엇을 왜 바꿨는지 짧게 + **"폰 · PC에서 이 주소를 열어 이걸 보세요"**

## 9. 하지 않는 것

- 영어 아닌 화면 글 (위 예외 말고)
- 확인 없이 쿠키 · 추적 · 광고 넣기, `google-site-verification` 지우기
- 앱에 없는 기능 · 숫자를 소개 페이지 · 방침에 쓰기 (예: 두쿠아리움 다 자라는 날 수는 "알면 김새는 숫자"라 쓰지 않는다)
- 빌드가 깨진 채 푸시

## 10. 결정 기록 (사이트)

| 날짜 | 결정 |
| --- | --- |
| 2026-12-26 | 웹 할 일이 앱 1.5.0의 **반복 할 일 "이번만" 고치기**(`later-35`, 앱 `Todo.usual`)를 안다: 느긋 어항에서 놓친 몫이 새로 올 때 원래 제목으로 돌아간다 (`backup.ts` `usualTitle` = 앱 `asUsual`). 예전 앱 백업엔 이 칸이 없어 그대로. 웹에서 "이번만 / 앞으로"를 고르는 것은 아직 없고, 웹에서 제목을 고치면 이번 것만 바뀐다 |
| 2026-12-24 | 웹 할 일 마감일도 **7일 제한 없이** (앱 1.4.0과 같게, 래원 2026-12-23 "달력에서 자유롭게"): 오늘 ~ 7일 뒤는 목록에서 바로, 그 뒤는 "날짜 고르기"로 브라우저 달력 (1년 뒤까지, 앱 `Todo.lastDueDay`). **폰 앱이 +34(1.4.0) 이상일 때만** 켜짐 (`FAR_DUE_BUILD`, 1.3.0 폰은 먼 날짜 쪽지를 말없이 7일 뒤로 줄여서). 그래서 1.4.0보다 먼저 합쳐도 된다. 내년 날짜는 연도까지 보임. 열정 어항의 굶기(마감이 7일 넘게 남은 일은 빼고 셈)는 폰이 계산한 건강을 그대로 보여 줘서 웹에 고칠 것 없음 |
| 2026-12-22 | 웹도 **느긋 어항의 놓친 반복을 규칙 하나로** (앱 1.4.0, 래원 결정): 매일 · 요일 · N일마다 모두 다음 날 새 사료로 다시 보인다 (쉬는 날에도). 2026-10-24 줄의 "N일마다는 그대로 썩음 · 다음 반복 날에 닫힘"을 바꿈. `backup.ts` `repeatTodayShare` = 앱 `RepeatRefresh.todayShare`. 앱 1.4.0이 두 스토어에 나온 뒤 2026-12-27에 합침 (그 전 앱은 요일 · N일마다가 아직 썩는다) |
| 2026-12-22 | 웹 할 일 썩음 · "등록한 지 N일"을 앱 1.4.0 **예약 할 일**(`later-45`)과 같게: 나중 날로 적은 할 일(반복 아님 · `showFrom` 있음)은 적은 날이 아니라 **떨어진 날 자정부터** 24시간 뒤 썩고 날 수도 그날부터 (`backup.ts` `arrivedAt` = 앱 `Todo.arrivedAt`, 시각이 붙은 `showFrom`은 다음 날 자정). 떨어지기 전 할 일은 원래처럼 웹 목록에 안 보인다. **앱의 arrivedAt · rot.dart가 바뀌면 여기도 같이** |
| 2026-12-17 | 웹 할 일 썩음: 🧹 청소 생물을 **가방에 넣거나 · 다른 어항으로 옮기거나 · 바다로 보낸 것**도 앱처럼 계산 (백업의 `in` · `out` · `rest`, 앱 `Cleaner.startsAt` · `goneAt` · `endsAt`, 앱 2026-10-23 "작은 생물 빼기"). 그 전엔 산 날부터 수명 끝까지 어항에 있던 걸로 쳐서 웹의 썩은 정도가 폰보다 덜 보일 수 있었다. **앱의 Cleaner 저장 칸이 바뀌면 `parseCrew`도** |
| 2026-12-17 | 두쿠아리움 홈페이지 맨 위 영상을 **홍보 영상 v2 37초판**으로 바꿈 (래원 "이걸로 하자"): 금붕어 냠 · 탁해짐 · 알 · 테마 · 친구 어항 · 수족관 · 위젯과 웹 · 로고, 한 · 영. 만드는 곳은 doquarium 레포 `design/brand/promo-v2/make_promo.py --cut long` (docs/14 "홍보 영상 v2"), 웹용 720 폭 · 30fps · -24 LUFS · 약 2.4MB, 첫 장은 1초 장면 |
| 2026-12-12 | **두쿠아리움 홈페이지를 새로 디자인** (래원: "페이지 전체가 두쿠아리움 배경", "카드로 잘라 놓은 건 별로", "영상이 제일 위", "과하지 않게"): 페이지 전체에 **가만히 있는 깊은 바다 바탕 하나**(`site/bg-wide` · `bg-tall`, sticky라 스크롤해도 그대로, 푸터 앞에서 멈춤. 그래서 App 맨 바깥을 `overflow-x-hidden` → `overflow-x-clip`으로: hidden이면 sticky가 안 붙는다), 맨 위 오른쪽에 **홍보 영상 + 둘레 생물**(`hero-back` 영상 뒤 · `hero-front` 앞으로 살짝 겹침), 기능 6개는 카드 없이 **투명 바탕 폰 그림이 왼쪽 · 오른쪽 번갈아** (`site/{lang}-0N-*.webp`, 테마만 폰 대신 어항 세 장: 테마 화면 사진이 영어뿐이라). 스토어 그림 · 파노라마 띠는 뺌. 그림은 doquarium 레포 `design/brand/site/make_site.py` |
| 2026-12-12 | 두쿠아리움 홈페이지 앱 화면을 **새 스토어 그림 v3 "이어지는 심해 파노라마"**(doquarium 레포 `design/brand/store-v3/play/{en,ko}`, 01-eat · 02-rotten · 03-rarity · 04-themes · 05-aquarium · 06-group)로 바꾸고 기능 칸에 **테마**(04-themes) 추가 (래원: 스토어와 같이 업데이트). 글: 수족관 16마리 · 어항 사진 저장 · 나누기 · 작은 친구들(새우 · 달팽이 · 아기 문어 · 정원장어), 그 밖의 기능에 반복 할 일 · 카테고리 · 마감일 (테마는 기능 칸으로 옮김) |
| 2026-11-06 | 두쿠아리움 방침 출시 전 수정 (래원 OK): 친구에게 보이는 정보 · 96시간 예보 · 신고 내용 · 함께 쓰는 어항 약속 · EU/영국 문단 · Firebase 설치 번호. 계정 삭제 안내 "남는 것"에 입장 기록 · 공용 생물 옆 별명 · 신고 글 (앱 코드와 맞춤, 앱에서 지우게 되면 이 줄을 뺀다) |
| 2026-10-09 | 두쿠아리움 소개 · 개인정보처리방침 · 계정 삭제 안내 페이지 (방침만 한 · 영) |
| 2026-10-09 | 보호책임자 실명 Park Ra One |
| 2026-10-10 | 두쿠아리움을 Code Tiara보다 앞에 (메뉴 · 홈 · 도구 목록 · 검색) |
| 2026-10-10 | 사이트 속도: 아이콘 하나씩 import, 도구 lazy, 끝없는 애니메이션 없애기 (첫 파일 3.27MB → 약 560KB) |
| 2026-10-10 | 난이도 이름 Relaxed · Intense (앱과 같이) |
| 2026-10-11 | 문의 글 보관: 처리 후 지우고 최대 1년 · 오류 기록 90일 |
| 2026-10-12 | 콕 알림 하루 1번 기록(pushLog) 2일 뒤 자동 삭제 |
| 2026-10-18 | 방문자 분석 Vercel Web Analytics (쿠키 없음) · Search Console(raonepark@gmail.com) · 페이지마다 제목 · 설명 · 진짜 주소 |
| 2026-10-18 | 두쿠아리움 홍보 영상(래원 `doquarium-reel-02-deep`, 세로 32초, 영어 자막)을 **두쿠아리움 페이지 맨 위에만** (홈은 가볍게 그대로). 13MB → 웹용 1.45MB |
| 2026-11-10 | 스토어 버튼을 공식 검정 배지 → **흰 버튼 + 진짜 로고**로 (래원: 배지가 검정 상자라 어둡고 화질이 흐려 보임 → 비교 그림 A~D 중 C 고름). 구글 PNG 배지는 흐릿했고 두 배지 글자 크기도 달랐다. 로고는 SVG로 코드 안에 (`StoreBadges.tsx`), 배지 그림 파일은 지움 |
| 2026-11-09 | **아이폰도 출시** (App Store `id6821589383`): 스토어 버튼을 **공식 배지**로 (래원 요청: Google Play "다운로드" · App Store "다운로드" 그 배지). 공식 파일을 받아 둘레 빈칸만 잘라 `public/media/doquarium/badges/`에 (Google PNG · Apple SVG, 한 · 영), `StoreBadges.tsx` 하나로 두쿠아리움 첫 화면 · 홈 카드에 씀. 배지 "Out now · Android & iPhone" / "출시 · 안드로이드 · 아이폰", 자주 묻는 질문 · 가입 없이 칸에 "아이폰은 애플 로그인도" |
| 2026-11-09 | **두쿠아리움 Google Play 출시** (래원): 베타 모집 페이지 · 버튼 · 푸터 · 검색 항목을 빼고, 옛 `/doquarium/beta` 주소는 `/doquarium`으로 넘김 (`vercel.json`). 배지 "Now on Google Play · iPhone coming soon", Google Play 칸이 진짜 스토어 버튼(청록), App Store는 "준비 중". 래원 요청으로 **웹에서 할 수 있는 일을 강조**: 첫 화면에 "컴퓨터라면? 웹에서 내 할 일 열기" 버튼, "컴퓨터에서도 내 어항" 칸(할 일 · 카테고리 · 마감일 · 한 달 달력 · 단체 어항), 자주 묻는 질문 "컴퓨터에서도 쓸 수 있나요?", 푸터 "웹에서 할 일", 검색 창 "Doquarium on the Web". 웹 기능이 바뀌면 `doquariumHome.ts`의 `web` 글도 |
| 2026-10-30 | **웹 할 일 3단계** (사용 피드백): 전체 보기는 **카테고리별 칸 + 색 점**(칩 · 칸 제목 · 할 일 왼쪽 띠, 색은 카테고리 순서대로 8가지 `CATEGORY_COLORS`, 웹에만) · **카테고리 이름 바꾸기 · 지우기**(고른 칩 옆 연필, 지우면 할 일은 카테고리 없음으로) · **마감일 정하기 · 바꾸기 · 없애기**(오늘 ~ 7일 뒤, 반복 할 일은 못 바꿈) · **월별 보기**(달력: 끝낸 일 ✓ · 마감 ○, 날짜를 누르면 목록. 끝낸 일은 30일 + 앱이 따로 남기는 1년 기록 `done_archive`). 새 쪽지(`due` · `renameCategory` · `deleteCategory`)는 폰 앱 **+24부터**만 켜짐(`EDIT_MORE_BUILD`), 그 전엔 업데이트 안내 |
| 2026-10-24 | **전체 리그레션 (폰 375 · PC 1280, 페이지 38개 + 도구 15개 실제 사용)** 뒤 고침: 한국어는 단어 중간에서 줄을 안 바꿈(`body`에 `word-break: keep-all`, 사이트 전체) · 푸터를 `SiteFooter.tsx`로 빼고 한국어 페이지에선 한국어 + `/ko` 링크(페이지가 `<html lang>`을 바꾸면 따라감) · 없는 주소는 "404" 화면(`NotFoundView`, 검색 제외) · 도구 분류를 **PDF · Image · Design · Developer · Everyday**로(래원 "효율적으로") · 코드 티아라는 "Mac · Windows 지금, 안드로이드는 아직"(래원) · 운동 캔버스 `/ko`는 주소가 저장된 언어보다 우선 + 왼쪽 설명 카드도 한국어(`tools.ts`의 `ko`) · 폰에서 넘치던 곳(바코드 · 사이즈 · JSON · 운동 · 그라디언트 미리보기 높이 0) · 저널 표는 폰에서 줄마다 카드 · 저널 목차(PC 1280 잘림) · 읽는 시간은 글자 수로 · 마크다운 미리보기 스타일(`md-preview`) · 끝없이 깜빡이던 점 7곳 멈춤 · 영어 도구의 한국어 알림(복사됨 · PDF 받음) 영어로 · HEIC 라이브러리 버전 고정(`heic2any@0.0.4`) · 방침 · 삭제 안내에 Apple 로그인 |
| 2026-10-24 | **느긋 어항의 반복 새로고침을 웹도** (래원 "웹도 느긋 반복 규칙 맞추기", 앱 908d834 `test-30`): 🌿 느긋 어항의 매일 · 요일 반복은 놓친 몫이 다음 반복 날 자정에 닫히고 오늘 몫만 → 웹도 그릴 때 같은 계산(`backup.ts` `refreshRepeats` · `repeatShareDay` = 앱 `lib/models/repeat_refresh.dart` `RepeatRefresh.shareDay`). 난이도는 백업 `fish_health(@어항)`의 `mode` ("hard"만 열정, 기록이 없거나 그 밖은 느긋 = 앱 `Difficulty.byName`). **서버에 아무것도 쓰지 않는다** (웹 "끝내기" 쪽지는 같은 할 일 id, 폰이 쪽지 전에 새로고침해서 보상 그대로). 하루치 찌꺼기(`residueAt`)는 물고기 건강에만 들어가 웹은 폰이 저장한 건강 그대로 보여 준다. 🔥 열정 어항 · N일마다는 그대로 썩음. 페이지를 켜 둔 채 자정이 지나면 한 번 다시 그림. **앱의 RepeatRefresh가 바뀌면 여기도 같이** |
| 2026-10-23 | 웹 할 일에 **썩는 표시**(앱 `lib/models/rot.dart`를 `backup.ts` `rotLevel`로 옮김: 적고 24시간 · 마감 다음 날 자정부터, 🧹 청소 생물 10%씩 최대 30% 덜, 말은 앱의 "어제 등록 · 등록한 지 N일 · 마감 N일 지남 · 다 썩음") + **물고기 상태 한 줄**(백업의 `fish_health` 그대로, 숫자 없이) + 목록 순서를 앱과 같게(`order ?? createdAt` 큰 것 위). **앱의 썩는 규칙 · 말이 바뀌면 여기도 같이** |
| 2026-10-23 | **웹 애플 로그인** (`/doquarium/app`, 구글 버튼 옆). 애플 Services ID `com.lumora.doquarium.web` (도메인 doquarium-c0f89.firebaseapp.com, 돌아올 주소 `/__/auth/handler`) + Sign in with Apple 키(Key ID 77YKFR5L5V, 파일은 레포 밖 `C:/Users/ASUS/.doquarium-keys/`)를 Firebase Apple 공급자에 넣음 (래원이 직접, 2026-10-23). 같은 Apple ID면 아이폰 앱과 같은 계정 |
| 2026-10-22 | **웹 할 일 2단계: 웹에서 바꾸기** (래원 요청: 카테고리 고르기 · 새로 만들기도). 추가(지금 고른 카테고리로) · 동그라미로 끝내기 · 끝낸 일 되돌리기 · 글자를 눌러 제목 · 카테고리 고치기 · 지우기(한 번 더 눌러 확인) · 새 카테고리(어항마다 8개 · 이름 12자). 웹은 백업을 고치지 않고 우편함 `inbox/{uid}/notes`에 쪽지만, 아직 폰에 안 간 것은 시계 표시 + "다음에 앱을 열 때 전해져요". **사람마다 폰 앱이 +19 이상일 때만 켜짐** (백업의 `whats_new_build` ≥ `MIN_APP_BUILD`, 래원 결정 2026-10-23: +19 나오는 날 바로). 그 전 폰은 보기만 + "업데이트하고 한 번 열면" 안내. 전체를 끄려면 `VITE_DOQ_WEB_WRITES=0`. 시험은 `VITE_DOQ_EMULATOR=1`(에뮬레이터 · 가짜 구글 계정) |
| 2026-10-22 | `/doquarium`을 **두쿠아리움 공식 홈페이지**로 다시 만듦 (한 · 영 `/ko`): 스토어 문구 바탕 글 + 진짜 앱 화면 5장 + 홍보 영상 + 그 밖의 기능 6개 + 원칙 + 자주 묻는 질문 + 연락 · 방침 링크. 사이트가 그린 등급 물고기(`RarityFish`)는 앱과 생김새가 달라 뺌 (래원 결정: 주소 그대로 · 한영 · 진짜 화면 위주). 스토어 문구가 바뀌면 `doquariumHome.ts`도 |
| 2026-10-22 | 홍보 영상을 **언어마다**: 영어 `doquarium-store-en` · 한국어 `doquarium-store-ko` (장면 · 음악이 같고 자막만 다른 짝, 래원 결정). 소리는 웹용으로 -24 LUFS, 소리를 켜면 절반 볼륨 + 볼륨 막대 (아이폰은 켜기 · 끄기만). 예전 `reel-02-deep`은 뺌 |
| 2026-10-22 | **웹 할 일 1단계: 구글 로그인 + 보기** (`/doquarium/app`). 래원 결정: 범위는 보기 · 추가 · 끝내기 · 고치기 · 지우기, 주소 lumora.tools, 구글 먼저 · 애플 다음, 서버 규칙은 새 앱(+19)과 같이 배포. 2단계(웹 → 우편함 쪽지) · 3단계(앱이 쪽지 반영)는 doquarium 레포. Firebase "승인된 도메인"에 www.lumora.tools · lumora.tools가 있어야 로그인된다 |
| 2026-10-22 | (그 전) 홈페이지에서 로그인해 할 일 보기 · 추가 · 끝내기: **출시 뒤** (doquarium 레포 docs/10 "PC에서 쓰기" · `later-13`). 웹은 우편함에 쪽지만 넣고 폰 앱이 열릴 때 반영 (물고기는 폰에만), 로그인은 구글 · 애플. 어디에 올릴지(lumora.tools · Firebase Hosting) · 범위는 아직 정할 것. 만들 때 방침(docs/19 → `doquarium.ts`)도 |
| 2026-10-18 | 두쿠아리움 베타 테스터 모집 페이지 `/doquarium/beta`(한 · 영) + 홈 · 두쿠아리움 페이지 버튼 (12명 · 14일 규칙, 잠시). 가입: 가장 쉬운 길은 Gmail을 doquarium@gmail.com으로 보내기, 직접은 크롬 → 그룹 가입 → 테스터 되기 → 설치 (doquarium docs/14와 같게). 다 모이면 `BETA.recruiting = false` |
