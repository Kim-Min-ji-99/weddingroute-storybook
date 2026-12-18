import{u as o,j as n,M as r}from"./blocks-DUzbYjwl.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-CieJ6yXl.js";function c(s){const e={code:"code",em:"em",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...o(),...s.components};return n.jsxs(n.Fragment,{children:[n.jsx(r,{title:"Get Started/Storybook 가이드"}),`
`,n.jsx(e.h1,{id:"storybook-가이드",children:"Storybook 가이드"}),`
`,n.jsx(e.h2,{id:"보는-법",children:"보는 법"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"왼쪽 목록"})," — Foundation(기초) → Components(종류별) → Patterns(화면 전용) 순서예요. 맨 위 찾기 칸에 ",n.jsx(e.code,{children:"Button"}),", ",n.jsx(e.code,{children:".ex-chip"}),", ",n.jsx(e.code,{children:"탐색"})," 처럼 넣으면 바로 찾아요."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Docs"})," — 종류마다 맨 위 Docs 를 누르면 설명 · 쓰는 규칙 · 기본 이야기 · ",n.jsx(e.em,{children:"시안에서 모은 같은 종류"})," 표가 한 페이지에 나와요."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Controls(아래 칸)"})," — 글자 · 모양 · 크기 · 상태를 바꿔 봐요. 시안에서 모은 이야기는 ",n.jsx(e.strong,{children:"모양"})," 칸에서 변형(on · sm · 시트 안 …)을 골라요."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"버튼을 누르면"})," — 시안에서 어느 화면(",n.jsx(e.code,{children:"data-go"}),")이나 동작(",n.jsx(e.code,{children:"data-act"}),")으로 가는지 틀 아래에 보여 줘요. 실제로 이동하지는 않아요."]}),`
`,n.jsxs(e.li,{children:["위 막대의 ",n.jsx(e.strong,{children:"배경 · 크기 · 확대"})," 로 폰 크기 · 어두운 배경에서 볼 수 있어요."]}),`
`]}),`
`,n.jsx(e.h2,{id:"이름-읽는-법",children:"이름 읽는 법"}),`
`,n.jsxs(e.p,{children:[`| 이름 | 뜻 |
|---|---|
| `,n.jsx(e.code,{children:"Default"})," · ",n.jsx(e.code,{children:"Variants"})," · ",n.jsx(e.code,{children:"Sizes"})," · ",n.jsx(e.code,{children:"With Icon"})," · ",n.jsx(e.code,{children:"Disabled"}),` | 직접 만든 기본 이야기(컨트롤로 바꿔 봐요) |
| `,n.jsx(e.code,{children:".ex-chip · 탐색"}),` | 시안에서 모은 컴포넌트 · 클래스 이름 · 가장 많이 쓰인 화면 묶음 |
| `,n.jsx(e.code,{children:"ex-"})," ",n.jsx(e.code,{children:"cm-"})," ",n.jsx(e.code,{children:"bd-"})," … | 화면별 접두어(탐색 · 청모 · 예산 대시보드 …) |"]}),`
`,n.jsx(e.h2,{id:"고치는-흐름",children:"고치는 흐름"}),`
`,n.jsxs(e.ol,{children:[`
`,n.jsxs(e.li,{children:["색 · 모양은 ",n.jsx(e.code,{children:"web-prototype/styles/"}),", 선 아이콘 · 시트 같은 조각은 ",n.jsx(e.code,{children:"web-prototype/core.js"}),", 글래스 아이콘은 ",n.jsx(e.code,{children:"web-prototype/screens/99z_glass.js"})," 를 고쳐요"]}),`
`,n.jsxs(e.li,{children:["GitHub ",n.jsx(e.code,{children:"main"})," 에 올리면 Actions ",n.jsx(e.strong,{children:"'Storybook 빌드'"})," 가 다시 만들어 공개 주소에 올려요(1~3분)"]}),`
`,n.jsxs(e.li,{children:["화면을 많이 바꿨으면 컴포넌트 목록을 다시 모아요(",n.jsx(e.code,{children:"design-system/"})," 에서 ",n.jsx(e.code,{children:"npm run harvest"})," · Playwright 가 있는 곳) — 종류가 틀리게 나뉘었으면 ",n.jsx(e.code,{children:"scripts/taxonomy.mjs"})," 의 ",n.jsx(e.code,{children:"OVERRIDE"})," 에 적어요"]}),`
`]}),`
`,n.jsx(e.h2,{id:"내-컴퓨터에서",children:"내 컴퓨터에서"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-bash",children:`cd design-system
npm ci
npm run storybook   # http://localhost:6006
`})})]})}function t(s={}){const{wrapper:e}={...o(),...s.components};return e?n.jsx(e,{...s,children:n.jsx(c,{...s})}):c(s)}export{t as default};
