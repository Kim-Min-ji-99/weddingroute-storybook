import{u as i,j as n,M as d}from"./blocks-DxTTSDGn.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-Bhuk2253.js";function r(s){const e={code:"code",h1:"h1",h2:"h2",li:"li",strong:"strong",ul:"ul",...i(),...s.components};return n.jsxs(n.Fragment,{children:[n.jsx(d,{title:"Get Started/Changelog"}),`
`,n.jsx(e.h1,{id:"changelog",children:"Changelog"}),`
`,n.jsx(e.h2,{id:"2026-12-18--3차",children:"2026-12-18 · 3차"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Button 정리(피드백)"})," — 버튼에 섞여 있던 42개를 맞는 종류로: 이미지 레이아웃(bqg-btn) → Patterns · 칩(bqg-mixbtn · 빠른 금액 · 시간 · 분류) → Chip · 카드 버튼(st-shop · cr-area · 다음 할 일 · 안내 카드) → Card · 라디오 고르기(mfp-sec · 분류 · 종류 · 답) → OptionList · 아이콘만(ic-btn · gobtn · dp-more · 더 보기) → IconButton · 지도 핀(km-pin) · 내 위치 · 지도 이름표 → 새 종류 ",n.jsx(e.strong,{children:"Marker"})," · 줄(알림 · 다음 · 설정) → ListItem · 입력+버튼 · 날짜 고르기 → Input · Button 은 글자 버튼 · 링크 · 버튼 묶음 33개만"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Avatar 크기별"})," — 시안 아바타 크기 10가지(18 · 20 · 22 · 26(기본 .av) · 28 · 30 · 36 · 40 · 44 · 52px(.av.lg))를 크기마다 실제로 쓰는 UI 조각(알림 줄 · 할 일 줄 · 결정함 · 계정 카드 · 이름 정하기 · 온보딩) 안에서 보여 줘요(",n.jsx(e.code,{children:"scripts/avatars.cjs"})," · ",n.jsx(e.code,{children:"catalog/avatars.json"}),")"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Button 위계"})," — Primary(",n.jsx(e.code,{children:".btn.primary"})," · 키컬러 · 옛 ",n.jsx(e.code,{children:".btn.key"})," · 오늘의 질문 보내기 버튼도 이것으로) · Secondary(",n.jsx(e.code,{children:".btn"})," · 검정 기본) · Tertiary(",n.jsx(e.code,{children:".btn.ghost"})," · 회색) · Hierarchy 이야기"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"BottomSheet 디자인 시스템(시안 반영)"})," — 바텀시트 하나: 손잡이 · 머리(.sheet-hd) · 내용 칸(.sheet-bd) · 아래 버튼(.sheet-ft · 스크롤해도 아래에 붙음) · ",n.jsx(e.code,{children:"sheetUI({ title, lead, body, actions })"})," · 시트가 열리면 맨 위 헤더도 같이 딤(딤 z 30 → 50 · 토스트만 위) · Anatomy · Confirm · List · Form · Options · Info · Send Sheet · 바텀시트가 아니던 것(보내기 옵션 줄 · 문서 종이)은 맞는 종류로"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Badge 하나로(시안 반영)"})," — 시안 배지 762곳을 공통 규칙(",n.jsx(e.code,{children:"styles/99zzz_badge.css"})," · ",n.jsx(e.code,{children:".badge"}),")으로 · 알약 모양 하나 · 크기 S(높이 20 · 10px 700) · M(높이 24 · 12px 보통) · 톤 × 채움 7가지(Primary Solid · Soft · Outline / Neutral Soft · Outline / Inverse / Overlay) · 종류 Status · Tag · Count · Dot · 아이콘 앞(ic-start) · 뒤(ic-end) · 상태 색 고정(진행 전 · 진행 중 · 완료 · 밀림) · 플랜 알약 · 토글 줄 · 링크 버튼은 Button · Chip · Checkbox 로 옮겼어요"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Avatar 정리"})," — 동그라미 안에 이름(첫 글자)이 든 것만 아바타(",n.jsx(e.code,{children:".av"})," 3모양 · ",n.jsx(e.code,{children:".avs"}),") · 물음표 · 더하기 · 아이콘이 든 동그라미는 뺐고, 이름 입력칸 → Input, 이름 버튼 → Button, 이름 글자 → InformationText, 문서 미리보기 → Card 등 맞는 종류로 옮겼어요(",n.jsx(e.code,{children:"scripts/taxonomy.mjs"})," · ",n.jsx(e.code,{children:"keepVariant"}),")"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"스타일 밖 글자 0개(시안 반영)"})," — 슬라이드 · 청첩장 미리보기는 정해진 폭(500 · 390 · 416px)에서 토큰 글자로 그리고 칸 폭에 맞춰 통째로 줄여요(",n.jsx(e.code,{children:"screens/99zzz_fit.js"})," · zoom) · 문서 미리보기 · 잠금 화면 그림 · 청첩장 표지 · 자리 배치도 글자도 가까운 토큰으로 · 시안 글자 27,276개가 모두 토큰 · Typography 의 예외 표는 지웠어요"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Special Cases 를 토큰 값 그대로"})," — 디데이 · 큰 숫자 · 숫자 칸 · 로고 626개의 줄 높이 · 자간까지 토큰으로(예: 홈 D-day 34px / 34px / 900 / -0.5px) · 스플래시 '웨딩루트'는 로고 스타일(17px)"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Line 페이지"})," — 그림자 토큰이 '토큰 밖 라인'에 잘못 보이던 것 고침"]}),`
`,n.jsx(e.li,{children:"명조(Noto Serif KR) 900 · Cormorant Garamond 700 웹 글꼴을 더 불러와요(토큰 굵기)"}),`
`]}),`
`,n.jsx(e.h2,{id:"2026-12-18--2차",children:"2026-12-18 · 2차"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"글자를 토큰 17개로 모두 맞춤(시안 반영)"})," — 13px 800 → 700(라벨 하나로), 15px 700 → 800 · 15px 보통 → 14px, 캡션은 12px · 11px 보통(400) · 10px 700 셋만 남기고 같은 크기는 모두 그 굵기로, 그 밖에 없는 조합(16px 800 · 14px 700 · 44 · 56px 큰 숫자 등)은 가까운 스타일로 · 시안 글자 8,200개 바뀜 · 원래 토큰이던 글자는 그대로 · 넘치거나 잘린 글자 없음 · 스타일에 맞는 글자 98.6%(나머지는 미리보기 그림 안 글자)"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:'Typography 이름을 "영역-굵기"로'})," — ",n.jsx(e.code,{children:"typo-display-black"})," · ",n.jsx(e.code,{children:"typo-title-black"})," · ",n.jsx(e.code,{children:"typo-heading-extrabold"})," · ",n.jsx(e.code,{children:"typo-subtitle-extrabold"})," · ",n.jsx(e.code,{children:"typo-headline-bold"})," · ",n.jsx(e.code,{children:"typo-subhead-extrabold"})," · ",n.jsx(e.code,{children:"typo-body-regular"})," · ",n.jsx(e.code,{children:"typo-body-extrabold"})," · ",n.jsx(e.code,{children:"typo-body-sm-regular"})," · ",n.jsx(e.code,{children:"typo-label-bold"})," · ",n.jsx(e.code,{children:"typo-caption-regular"})," · ",n.jsx(e.code,{children:"typo-caption-sm-regular"})," · ",n.jsx(e.code,{children:"typo-caption-xs-bold"})," + 숫자 · 로고 4개 · 옛 이름(body2 · label-strong · caption-medium · meta …)은 지웠어요 · 맨 위에 서체(Pretendard · Noto Serif KR · Cormorant Garamond · Caveat · Nanum Pen Script)"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"그림자 · 라인을 모두 토큰으로(시안 반영)"})," — ",n.jsx(e.code,{children:"--ring-halo"}),"(바깥 4px 연분홍 · 지금 단계 점) 추가 · 토큰이 아닌 그림자 · 라인 59가지를 가까운 토큰으로 · 흰 틈(겹친 아바타 · 아이콘 위 점)은 outline 흰 선, 라디오 점은 배경으로 그려요"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Radius & Spacing"})," — 휴대폰 틀 없이 문서 형식 · 모서리 13단계마다 쓰는 자리 · 화면 좌우 여백(20px)과 섹션 · 카드 간격을 393px 화면 그림으로"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Icon"})," — 자리별 모양을 사각형(칸 · 아이콘 크기)으로 · 자리마다 예시 아이콘 · 글래스 · 선을 따로 · 글래스 → 선 짝과 선 아이콘 모드 크기"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Image → 3D icon"})," — 탐색 순서(시기 6단계 · 카드 55장)대로 보기 · 전체 보기 · 오늘의 질문 화분 5단계 + 말풍선 · 관리 길잡이 3D · Supabase 폴더(원본 목록은 그대로)"]}),`
`]}),`
`,n.jsx(e.h2,{id:"2026-12-18--1차",children:"2026-12-18 · 1차"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"글자 크기 정리(시안 반영)"})," — 반 픽셀 크기(10.5 · 11.5 · 12.5 · 13.5 · 14.5px)와 스타일에 없는 크기 · 굵기를 가까운 글자 스타일로 · CSS 155개 파일 · 스타일에 맞는 글자 72.6% → 95.9% · 넘치거나 잘린 글자 없음"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"퍼지는 그림자 합치기(시안 반영)"})," — 59가지를 6단계로(",n.jsx(e.code,{children:"--sh-xs"})," · ",n.jsx(e.code,{children:"--sh-sm"})," · ",n.jsx(e.code,{children:"--sh"})," · ",n.jsx(e.code,{children:"--sh-md"})," · ",n.jsx(e.code,{children:"--sh-lg"})," · ",n.jsx(e.code,{children:"--sh-key"}),") · 폰 틀 · 어두운 발표 화면 · 위로 드리우는 그림자는 그대로"]}),`
`,n.jsx(e.li,{children:"Foundation 페이지가 Docs 에서 왼쪽이 잘리던 문제를 고쳤어요"}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Drop Shadow 를 두 형식으로"})," — Shadow(퍼지는 그림자 · ",n.jsx(e.code,{children:"--sh"}),") · Line(테두리 · ",n.jsx(e.code,{children:"--ring-line"})," · ",n.jsx(e.code,{children:"--ring-ink"})," · ",n.jsx(e.code,{children:"--ring-key"}),") · Storybook 자체 스타일은 목록에서 뺐어요"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"테두리 그림자 합치기(시안 화면에도 반영)"})," — ",n.jsx(e.code,{children:"inset 2px ink"})," · ",n.jsx(e.code,{children:"바깥 2px ink"})," → ",n.jsx(e.code,{children:"--ring-ink"}),", ",n.jsx(e.code,{children:"inset 2px key"})," → ",n.jsx(e.code,{children:"--ring-key"}),", ",n.jsx(e.code,{children:"inset 1px line"})," · ",n.jsx(e.code,{children:"바깥 1px rgba(17,17,17,.06)"})," → ",n.jsx(e.code,{children:"--ring-line"}),"(모두 안쪽 1.5px) · CSS 37개 파일 106곳 · 화면 16개 테두리 두께가 바뀜"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Typography 를 텍스트 기준으로"})," — 시안 글자 21,828개를 재서 글자 스타일 25개(",n.jsx(e.code,{children:".typo-*"})," · 시안 글자의 72.6%) · 예시 문장 '둘이 같이 정하는 결혼 준비 웨딩 루트' · 정리할 크기(반 픽셀 등) 표"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Color 를 SDS 방식으로 정의"})," — Main(Primary · Peony Rose 50~900 / Secondary · Ink) · Neutral(Gray 50~800 · Base) · Point(글래스 아이콘 Green · Orange · Pink · Violet · Red · Blue + Focus · Kakao) · Surface(파스텔 면) · Semantic(역할 토큰 → 단계)"]}),`
`,n.jsxs(e.li,{children:["단계 이름을 시안 ",n.jsx(e.code,{children:"styles/base.css"})," 에 CSS 변수로 정의(",n.jsx(e.code,{children:"--peony-500"})," …) · 값은 시안에서 이미 쓰던 색에서 골랐어요 · 화면 모양은 그대로"]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Brand Color · Peony Rose"})," 를 따로(단계 띠 · 쓰는 규칙 · 예시) · ",n.jsx(e.strong,{children:"Brand Palette"}),"(그림용 BRAND_PAL)도 따로"]}),`
`,n.jsxs(e.li,{children:["SDS 방식으로 다시 나눴어요 — ",n.jsx(e.strong,{children:"Get Started · Foundation · Components · Patterns"})]}),`
`,n.jsx(e.li,{children:"Components 를 종류별로(Button · Chip · Card · ListItem · OptionList · Progress …) · 종류마다 Docs · 기본 이야기 · 시안에서 모은 같은 종류"}),`
`,n.jsx(e.li,{children:"종류로 못 나눈 화면 전용 덩어리는 Patterns 로(화면 묶음별)"}),`
`,n.jsx(e.li,{children:"Foundation 에 Drop Shadow(시안에서 쓰인 그림자 순위) · Radius & Spacing 추가"}),`
`]}),`
`,n.jsx(e.h2,{id:"2026-12-17",children:"2026-12-17"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"시안 화면 255개 · 시트에서 실제로 쓰인 컴포넌트 724개를 모아 하나씩 넣었어요"}),`
`,n.jsx(e.li,{children:"그림(art) 이야기를 뺐어요"}),`
`,n.jsx(e.li,{children:"아이콘을 글래스 + 선으로 나란히 · 자리별 모양"}),`
`,n.jsx(e.li,{children:"공개 주소(GitHub Pages · weddingroute-storybook) · main 에 올리면 저절로 다시 빌드"}),`
`,n.jsx(e.li,{children:"처음 만듦 — 색 · 글자 · 아이콘 · Supabase 이미지 · 기본 컴포넌트"}),`
`]})]})}function t(s={}){const{wrapper:e}={...i(),...s.components};return e?n.jsx(e,{...s,children:n.jsx(r,{...s})}):r(s)}export{t as default};
