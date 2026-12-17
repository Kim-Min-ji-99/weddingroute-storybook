const c=(t,s)=>window.I(t,s),i={title:"컴포넌트/기본/버튼 · 칩",parameters:{docs:{description:{component:"아래쪽 큰 버튼은 화면마다 하나(한 화면에 할 일 하나) · 보조는 ghost · 키컬러(key)는 지금 해야 할 것에만 · 글자 버튼(.btn-txt)은 섹션 안에서만 모양이 잡혀요."}}}},u={name:"버튼",args:{글자:"다음",모양:"기본",크기:"기본",아이콘:"",꺼짐:!1},argTypes:{모양:{control:"inline-radio",options:["기본","ghost","key"]},크기:{control:"inline-radio",options:["기본","sm"]},아이콘:{control:"text",description:"아이콘 이름(예: share · people) · '기초/아이콘'에서 찾아요"}},render:t=>`<div class="sec"><button class="${["btn",t.모양!=="기본"&&t.모양,t.크기==="sm"&&"sm"].filter(Boolean).join(" ")}" data-act="next"${t.꺼짐?' disabled style="opacity:.35"':""}>${t.아이콘?c(t.아이콘,"s"):""}${window.esc(t.글자)}</button></div>`},n={name:"버튼 · 모두",render:()=>`<div class="sec">
    <button class="btn" data-go="plan">기본 · 다음 단계로</button><div style="height:10px"></div>
    <button class="btn ghost" data-go="mycrew">ghost · 보조</button><div style="height:10px"></div>
    <button class="btn key" data-go="cheongmo">key · 지금 할 것</button><div style="height:10px"></div>
    <div class="row2"><button class="btn sm ghost" data-act="back">sm · 이전</button><button class="btn sm" data-act="next">sm · 다음</button></div>
    <button class="btn-txt" data-go="crewplan">글자 버튼 · 역할 · 인원 고치기</button>
    <p style="margin:12px 0 0;text-align:center"><button class="link" data-go="policy">밑줄 링크 · 환불 정책 보기</button></p></div>`},a={name:"칩",render:()=>`<div class="sec">
    <p class="ds-p">작은 칩(.chip) · 상태 · 태그</p><div class="chips"><span class="chip">기본</span><span class="chip on">${c("check","xs")}켜짐</span><span class="chip key">키컬러 · 지금 할 때</span></div>
    <p class="ds-p" style="margin-top:18px">고르는 칩(.ex-chip) · 질문의 답</p><div class="ex-chips"><button class="ex-chip on" data-act="pick" data-v="a">지인에게 부탁</button><button class="ex-chip" data-act="pick" data-v="b">아직 몰라요</button></div>
    <p class="ds-p" style="margin-top:18px">작은 고르는 칩(.ex-chips.sm)</p><div class="ex-chips sm"><button class="ex-chip on">10~15만</button><button class="ex-chip">15~20만</button><button class="ex-chip">만나서 정해요</button></div></div>`},e={name:"세그먼트",args:{항목:"전체, 식장, 스드메, 청첩장",고른것:0},render:t=>'<div class="seg">'+t.항목.split(",").map((s,o)=>`<button class="${o===+t.고른것?"on":""}" data-act="seg" data-i="${o}">${window.esc(s.trim())}</button>`).join("")+"</div>"},C=["Button","ButtonAll","Chips","Segment"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: '버튼',
  args: {
    글자: '다음',
    모양: '기본',
    크기: '기본',
    아이콘: '',
    꺼짐: false
  },
  argTypes: {
    모양: {
      control: 'inline-radio',
      options: ['기본', 'ghost', 'key']
    },
    크기: {
      control: 'inline-radio',
      options: ['기본', 'sm']
    },
    아이콘: {
      control: 'text',
      description: "아이콘 이름(예: share · people) · '기초/아이콘'에서 찾아요"
    }
  },
  render: a => {
    const cls = ['btn', a.모양 !== '기본' && a.모양, a.크기 === 'sm' && 'sm'].filter(Boolean).join(' ');
    return \`<div class="sec"><button class="\${cls}" data-act="next"\${a.꺼짐 ? ' disabled style="opacity:.35"' : ''}>\${a.아이콘 ? I(a.아이콘, 's') : ''}\${window.esc(a.글자)}</button></div>\`;
  }
}`,...u.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: '버튼 · 모두',
  render: () => \`<div class="sec">
    <button class="btn" data-go="plan">기본 · 다음 단계로</button><div style="height:10px"></div>
    <button class="btn ghost" data-go="mycrew">ghost · 보조</button><div style="height:10px"></div>
    <button class="btn key" data-go="cheongmo">key · 지금 할 것</button><div style="height:10px"></div>
    <div class="row2"><button class="btn sm ghost" data-act="back">sm · 이전</button><button class="btn sm" data-act="next">sm · 다음</button></div>
    <button class="btn-txt" data-go="crewplan">글자 버튼 · 역할 · 인원 고치기</button>
    <p style="margin:12px 0 0;text-align:center"><button class="link" data-go="policy">밑줄 링크 · 환불 정책 보기</button></p></div>\`
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: '칩',
  render: () => \`<div class="sec">
    <p class="ds-p">작은 칩(.chip) · 상태 · 태그</p><div class="chips"><span class="chip">기본</span><span class="chip on">\${I('check', 'xs')}켜짐</span><span class="chip key">키컬러 · 지금 할 때</span></div>
    <p class="ds-p" style="margin-top:18px">고르는 칩(.ex-chip) · 질문의 답</p><div class="ex-chips"><button class="ex-chip on" data-act="pick" data-v="a">지인에게 부탁</button><button class="ex-chip" data-act="pick" data-v="b">아직 몰라요</button></div>
    <p class="ds-p" style="margin-top:18px">작은 고르는 칩(.ex-chips.sm)</p><div class="ex-chips sm"><button class="ex-chip on">10~15만</button><button class="ex-chip">15~20만</button><button class="ex-chip">만나서 정해요</button></div></div>\`
}`,...a.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: '세그먼트',
  args: {
    항목: '전체, 식장, 스드메, 청첩장',
    고른것: 0
  },
  render: a => '<div class="seg">' + a.항목.split(',').map((t, i) => \`<button class="\${i === +a.고른것 ? 'on' : ''}" data-act="seg" data-i="\${i}">\${window.esc(t.trim())}</button>\`).join('') + '</div>'
}`,...e.parameters?.docs?.source}}};export{u as Button,n as ButtonAll,a as Chips,e as Segment,C as __namedExportsOrder,i as default};
