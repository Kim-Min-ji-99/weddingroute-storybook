const t=(s,r)=>window.I(s,r),o=s=>window.esc(s),c={title:"컴포넌트/기본/섹션 · 카드 · 목록",parameters:{docs:{description:{component:"디바이더 대신 여백과 카드로 나눠요 · 글 대신 숫자 · 그림. 섹션 머리는 `sec(제목, 아이콘, {to, l}, 안쪽)` 하나로 그려요."}}}},u={name:"섹션 머리 · sec()",args:{제목:"역할별 현황 · 4개",아이콘:"people",더보기:"구성 고치기",갈곳:"crewplan"},argTypes:{아이콘:{control:"text",description:"앱에서는 섹션 제목 아이콘을 숨겨요(v297 · styles/99z_glass.css) · 코드에는 남겨 둬요"}},render:s=>window.sec(s.제목,s.아이콘,s.더보기?{to:s.갈곳,l:s.더보기}:null,'<div class="card pad">섹션 안쪽 내용이 여기에 와요</div>')},a={name:"카드 · 숫자 3칸",args:{필요:8,정해짐:5,기다림:1},render:s=>`<div class="card pad"><div class="stat3"><div class="stat"><b>${s.필요}<small>명</small></b><span>필요한 사람</span></div><div class="stat"><b>${s.정해짐}<small>명</small></b><span>정해졌어요</span></div><div class="stat"><b>${s.기다림}<small>명</small></b><span>답 기다림</span></div></div></div>`},n={name:"줄 버튼 · .rowl",args:{제목:"사례비 · 답례 준비",설명:"누구에게 · 봉투 몇 개 · 누가 언제",아이콘:"gift"},render:s=>window.sec("더 보기","compass",null,`<button class="rowl" data-go="thanksgift">${s.아이콘?`<span class="ib">${t(s.아이콘)}</span>`:""}<span class="bd"><b>${o(s.제목)}</b><span>${o(s.설명)}</span></span>${t("right","s")}</button>`)},C={name:"바로가기 타일 · .tiles",render:()=>window.sec("바로가기","spark",{to:"explore",l:"더보기"},'<div class="tiles">'+[["dress","본식 드레스","dress"],["map","홀 찾기","hallmap"],["people","웨딩 크루","mycrew"],["paper","청첩장","invitation"]].map(s=>`<button class="tile" data-go="${s[2]}"><span class="ib">${t(s[0])}</span><span>${s[1]}</span></button>`).join("")+"</div>")},e={name:"할 일 · .todo",args:{할일:"양가 인사와 상견례 날짜 잡기",시기:"D-450",끝남:!1},render:s=>`<button class="todo${s.끝남?" done":""}" data-act="todo" data-i="0"><span class="ck">${t("check")}</span><span class="bd"><span class="t">${o(s.할일)}</span><span class="m">${o(s.시기)} ${window.avs(["민","현"])}</span></span></button>`},l=["Section","Card","Rows","Tiles","Todo"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: '섹션 머리 · sec()',
  args: {
    제목: '역할별 현황 · 4개',
    아이콘: 'people',
    더보기: '구성 고치기',
    갈곳: 'crewplan'
  },
  argTypes: {
    아이콘: {
      control: 'text',
      description: '앱에서는 섹션 제목 아이콘을 숨겨요(v297 · styles/99z_glass.css) · 코드에는 남겨 둬요'
    }
  },
  render: a => window.sec(a.제목, a.아이콘, a.더보기 ? {
    to: a.갈곳,
    l: a.더보기
  } : null, '<div class="card pad">섹션 안쪽 내용이 여기에 와요</div>')
}`,...u.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: '카드 · 숫자 3칸',
  args: {
    필요: 8,
    정해짐: 5,
    기다림: 1
  },
  render: a => \`<div class="card pad"><div class="stat3"><div class="stat"><b>\${a.필요}<small>명</small></b><span>필요한 사람</span></div><div class="stat"><b>\${a.정해짐}<small>명</small></b><span>정해졌어요</span></div><div class="stat"><b>\${a.기다림}<small>명</small></b><span>답 기다림</span></div></div></div>\`
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: '줄 버튼 · .rowl',
  args: {
    제목: '사례비 · 답례 준비',
    설명: '누구에게 · 봉투 몇 개 · 누가 언제',
    아이콘: 'gift'
  },
  render: a => window.sec('더 보기', 'compass', null, \`<button class="rowl" data-go="thanksgift">\${a.아이콘 ? \`<span class="ib">\${I(a.아이콘)}</span>\` : ''}<span class="bd"><b>\${esc(a.제목)}</b><span>\${esc(a.설명)}</span></span>\${I('right', 's')}</button>\`)
}`,...n.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: '바로가기 타일 · .tiles',
  render: () => window.sec('바로가기', 'spark', {
    to: 'explore',
    l: '더보기'
  }, '<div class="tiles">' + [['dress', '본식 드레스', 'dress'], ['map', '홀 찾기', 'hallmap'], ['people', '웨딩 크루', 'mycrew'], ['paper', '청첩장', 'invitation']].map(t => \`<button class="tile" data-go="\${t[2]}"><span class="ib">\${I(t[0])}</span><span>\${t[1]}</span></button>\`).join('') + '</div>')
}`,...C.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: '할 일 · .todo',
  args: {
    할일: '양가 인사와 상견례 날짜 잡기',
    시기: 'D-450',
    끝남: false
  },
  render: a => \`<button class="todo\${a.끝남 ? ' done' : ''}" data-act="todo" data-i="0"><span class="ck">\${I('check')}</span><span class="bd"><span class="t">\${esc(a.할일)}</span><span class="m">\${esc(a.시기)} \${window.avs(['민', '현'])}</span></span></button>\`
}`,...e.parameters?.docs?.source}}};export{a as Card,n as Rows,u as Section,C as Tiles,e as Todo,l as __namedExportsOrder,c as default};
