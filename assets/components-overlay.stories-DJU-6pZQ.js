import{p as r}from"./iframe-D7bQC2xg.js";import"./preload-helper-PPVm8Dsz.js";const t=e=>{window.planOn=()=>!!e},B={title:"컴포넌트/기본/상단 · 시트 · 토스트",parameters:{docs:{description:{component:"오른쪽 위 플랜 표시(planPill) · 보내기 시트(sendSheet)는 core.js 원본이에요. '프리미엄'을 켜면 결제한 상태로 그려요. 카카오톡으로 내가 보내기는 늘 무료예요."}}}},u={name:"상단 바 · nav()",args:{제목:"의견 보내기",프리미엄:!1},render:e=>(t(e.프리미엄),window.nav(e.제목,window.planPill())+'<h1 class="pg" style="font-size:24px">불편한 점, 알려 주세요</h1><p class="lead">언제든 보내 주세요</p>')},n={name:"탭 화면 머리 · .top",render:()=>`<div class="top"><b class="logo">웨딩루트</b><span class="tr"><button class="iconbtn" data-go="notif" aria-label="알림">${window.I("bell")}<i class="dot"></i></button></span></div>`},a={name:"보내기 시트 · sendSheet()",parameters:{frame:"phone"},args:{제목:"청모 팀에게 보내기",무엇:"청모 질문지",사람수:6,프리미엄:!1,미리보기:!0},render:e=>(t(e.프리미엄),r({view:window.nav("청모 플래너")+'<h1 class="pg" style="font-size:24px">청모 팀 6명</h1>',sheet:window.sendSheet({title:e.제목,n:e.사람수,what:e.무엇,done:"cmSent",preview:e.미리보기?"webcm":""})}))},s={name:"토스트",parameters:{frame:"phone"},args:{글자:"부탁 문구를 복사했어요"},render:e=>r({view:window.nav("내 크루")+'<h1 class="pg" style="font-size:24px">우리 크루,<br>2자리 남았어요</h1>',toast:e.글자})},p=["Nav","Top","SendSheet","Toast"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: '상단 바 · nav()',
  args: {
    제목: '의견 보내기',
    프리미엄: false
  },
  render: a => {
    setPlan(a.프리미엄);
    return window.nav(a.제목, window.planPill()) + '<h1 class="pg" style="font-size:24px">불편한 점, 알려 주세요</h1><p class="lead">언제든 보내 주세요</p>';
  }
}`,...u.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: '탭 화면 머리 · .top',
  render: () => \`<div class="top"><b class="logo">웨딩루트</b><span class="tr"><button class="iconbtn" data-go="notif" aria-label="알림">\${window.I('bell')}<i class="dot"></i></button></span></div>\`
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: '보내기 시트 · sendSheet()',
  parameters: {
    frame: 'phone'
  },
  args: {
    제목: '청모 팀에게 보내기',
    무엇: '청모 질문지',
    사람수: 6,
    프리미엄: false,
    미리보기: true
  },
  render: a => {
    setPlan(a.프리미엄);
    return phone({
      view: window.nav('청모 플래너') + '<h1 class="pg" style="font-size:24px">청모 팀 6명</h1>',
      sheet: window.sendSheet({
        title: a.제목,
        n: a.사람수,
        what: a.무엇,
        done: 'cmSent',
        preview: a.미리보기 ? 'webcm' : ''
      })
    });
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: '토스트',
  parameters: {
    frame: 'phone'
  },
  args: {
    글자: '부탁 문구를 복사했어요'
  },
  render: a => phone({
    view: window.nav('내 크루') + '<h1 class="pg" style="font-size:24px">우리 크루,<br>2자리 남았어요</h1>',
    toast: a.글자
  })
}`,...s.parameters?.docs?.source}}};export{u as Nav,a as SendSheet,s as Toast,n as Top,p as __namedExportsOrder,B as default};
