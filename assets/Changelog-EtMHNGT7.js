import{u as r,j as n,M as o}from"./blocks-CSoHC9jr.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-CrZ7OyCT.js";function s(i){const e={code:"code",h1:"h1",h2:"h2",li:"li",strong:"strong",ul:"ul",...r(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(o,{title:"Get Started/Changelog"}),`
`,n.jsx(e.h1,{id:"changelog",children:"Changelog"}),`
`,n.jsx(e.h2,{id:"2026-12-18",children:"2026-12-18"}),`
`,n.jsxs(e.ul,{children:[`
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
`]})]})}function t(i={}){const{wrapper:e}={...r(),...i.components};return e?n.jsx(e,{...i,children:n.jsx(s,{...i})}):s(i)}export{t as default};
