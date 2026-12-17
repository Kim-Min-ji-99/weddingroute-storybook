import{u as r,j as s,M as d}from"./blocks-DoTHhVOA.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-D7bQC2xg.js";function c(n){const e={blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...r(),...n.components};return s.jsxs(s.Fragment,{children:[s.jsx(d,{title:"소개"}),`
`,s.jsx(e.h1,{id:"웨딩루트-디자인-시스템",children:"웨딩루트 디자인 시스템"}),`
`,s.jsxs(e.p,{children:["시안(",s.jsx(e.code,{children:"web-prototype/"}),")의 ",s.jsxs(e.strong,{children:["실제 CSS와 ",s.jsx(e.code,{children:"core.js"})," · 글래스 아이콘(",s.jsx(e.code,{children:"99z_glass.js"}),")을 그대로 불러와서"]}),` 보여 주는 Storybook이에요.
복사본이 아니라서, 시안 파일을 고치고 GitHub에 올리면 여기도 같이 바뀌어요.`]}),`
`,s.jsx(e.h2,{id:"원칙-stylesbasecss",children:"원칙 (styles/base.css)"}),`
`,s.jsxs(e.ul,{children:[`
`,s.jsx(e.li,{children:"한 화면에 할 일 하나"}),`
`,s.jsx(e.li,{children:"글 대신 숫자 · 그림"}),`
`,s.jsx(e.li,{children:"디바이더 대신 여백과 카드"}),`
`,s.jsxs(e.li,{children:["키컬러(",s.jsx(e.code,{children:"--key"}),")는 '지금'을 가리킬 때만"]}),`
`]}),`
`,s.jsx(e.h2,{id:"목록",children:"목록"}),`
`,s.jsxs(e.ul,{children:[`
`,s.jsxs(e.li,{children:[s.jsx(e.strong,{children:"기초 / 색"})," — ",s.jsx(e.code,{children:":root"})," 색 토큰 · 브랜드 팔레트 · 흰 바탕 대비 (",s.jsx(e.code,{children:"styles/base.css"})," · ",s.jsx(e.code,{children:"core.js"})," BRAND_PAL)"]}),`
`,s.jsxs(e.li,{children:[s.jsx(e.strong,{children:"기초 / 글자"})," — 화면 제목 · 설명 · 섹션 · 숫자 · 버튼 글자를 실제로 재서 표시 · 모서리 · 그림자 · 여백 (",s.jsx(e.code,{children:"build/font.css"})," · ",s.jsx(e.code,{children:"styles/base.css"}),")"]}),`
`,s.jsxs(e.li,{children:[s.jsx(e.strong,{children:"기초 / 아이콘"})," — 아이콘을 글래스 + 선으로 나란히 · 자리별 모양 (",s.jsx(e.code,{children:"core.js"})," · ",s.jsx(e.code,{children:"screens/99z_glass.js"})," · 화면 파일의 ",s.jsx(e.code,{children:"IC.이름="}),")"]}),`
`,s.jsxs(e.li,{children:[s.jsx(e.strong,{children:"에셋 / Supabase 이미지"})," — 3D 아이콘 · 글래스 아이콘 · 사진 · 일러스트 (",s.jsx(e.code,{children:"drive/"})," → Supabase Storage ",s.jsx(e.code,{children:"assets"}),")"]}),`
`,s.jsxs(e.li,{children:[s.jsx(e.strong,{children:"컴포넌트 / 기본"})," — 버튼 · 칩 · 세그먼트 · 섹션 · 카드 · 줄 버튼 · 타일 · 할 일 · 상단 · 보내기 시트 · 토스트를 컨트롤로 바꿔 보기 (",s.jsx(e.code,{children:"styles/*.css"})," · ",s.jsx(e.code,{children:"core.js"}),")"]}),`
`,s.jsxs(e.li,{children:[s.jsx(e.strong,{children:"컴포넌트 / 공통 · 시작 · 홈 · 탐색 · 결정함 · 오늘의 질문 · 내 정보 · 받는 사람 화면 · 그 밖"})," — 시안 화면 255개와 시트에서 실제로 쓰인 컴포넌트 ",s.jsx(e.strong,{children:"724개를 하나씩"}),". 왼쪽 위 찾기에 ",s.jsx(e.code,{children:".ex-chip"})," 처럼 이름을 넣어도 돼요. 모양(변형)은 '모양' 컨트롤로 골라요"]}),`
`]}),`
`,s.jsxs(e.p,{children:["버튼을 누르면 시안에서 ",s.jsxs(e.strong,{children:["어느 화면(",s.jsx(e.code,{children:"data-go"}),")이나 동작(",s.jsx(e.code,{children:"data-act"}),")으로 가는지"]})," 틀 아래에 보여 줘요. 실제 이동은 하지 않아요."]}),`
`,s.jsx(e.h2,{id:"고치는-흐름",children:"고치는 흐름"}),`
`,s.jsxs(e.ol,{children:[`
`,s.jsxs(e.li,{children:["색 · 모양은 ",s.jsx(e.code,{children:"web-prototype/styles/"})," , 선 아이콘 · 시트 같은 조각은 ",s.jsx(e.code,{children:"web-prototype/core.js"})," , 글래스 아이콘 실루엣 · 색은 ",s.jsx(e.code,{children:"web-prototype/screens/99z_glass.js"})," 를 고쳐요"]}),`
`,s.jsxs(e.li,{children:["커밋해서 GitHub ",s.jsx(e.code,{children:"main"}),"에 올리면 Actions ",s.jsx(e.strong,{children:"'Storybook 빌드'"})," 가 다시 만들어요"]}),`
`,s.jsxs(e.li,{children:["이미지는 ",s.jsx(e.code,{children:"drive/"}),"에 넣으면 Actions ",s.jsx(e.strong,{children:"'Supabase 에셋 동기화'"})," 가 올리고, 여기 '에셋' 목록도 다음 빌드에 따라와요"]}),`
`]}),`
`,s.jsx(e.h2,{id:"내-컴퓨터에서-보기",children:"내 컴퓨터에서 보기"}),`
`,s.jsx(e.pre,{children:s.jsx(e.code,{className:"language-bash",children:`cd design-system
npm ci
npm run storybook   # http://localhost:6006
`})}),`
`,s.jsxs(e.p,{children:[s.jsx(e.code,{children:"npm run build"})," 는 정적 파일(",s.jsx(e.code,{children:"storybook-static/"}),")을 만들어요."]}),`
`,s.jsxs(e.blockquote,{children:[`
`,s.jsx(e.p,{children:"화면 단위 시안은 아직 이 Storybook에 없어요(전체 화면은 시안 HTML에서 봐요). 서버 · SQL 은 확인하지 않았어요."}),`
`]})]})}function h(n={}){const{wrapper:e}={...r(),...n.components};return e?s.jsx(e,{...n,children:s.jsx(c,{...n})}):c(n)}export{h as default};
