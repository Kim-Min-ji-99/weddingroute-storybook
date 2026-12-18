const a=[["화면 제목","h1.pg",()=>'<h1 class="pg" style="font-size:24px">우리 크루,<br>2자리 남았어요</h1>',"h1.pg"],["설명 한 줄","p.lead",()=>'<p class="lead">역할마다 누가 맡는지 한눈에 봐요</p>',"p.lead"],["섹션 제목","sec() · .sec-h h2",()=>window.sec("이번 주 할 일","check",null,""),".sec-h h2"],["큰 숫자",".stat b",()=>'<div class="stat3"><div class="stat"><b>12<small>명</small></b><span>필요한 사람</span></div></div>',".stat b"],["숫자 설명",".stat span",()=>'<div class="stat3"><div class="stat"><b>12</b><span>필요한 사람</span></div></div>',".stat span"],["본문","body",()=>'<p style="margin:0">하객 220명 기준으로 계산했어요 · 숫자는 모두 범위예요</p>',"p"],["버튼 글자",".btn",()=>'<button class="btn">다음</button>',".btn"],["칩 글자",".chip",()=>'<div class="chips"><button class="chip">사회</button></div>',".chip"]],o=t=>Math.round(parseFloat(t)*10)/10,i={title:"Foundation/Typography",parameters:{docs:{description:{component:"글꼴은 Pretendard Variable(OFL · build/font.css에서 시안에 쓰는 글자만 줄인 파일)이에요. 숫자는 실제 CSS로 그린 결과를 재서 적어요."}}}},c={name:"Overview",render:()=>{const t=document.createElement("div");return t.innerHTML=a.map(([s,r,n])=>`<div class="ds-type"><code>${s} · ${r}</code><div class="ds-s">${n()}</div><div class="ds-m"></div></div>`).join(""),requestAnimationFrame(()=>t.querySelectorAll(".ds-type").forEach((s,r)=>{const n=s.querySelector(".ds-s "+a[r][3])||s.querySelector(".ds-s *");if(!n)return;const e=getComputedStyle(n);s.querySelector(".ds-m").innerHTML=`<code>${o(e.fontSize)}px · 굵기 ${e.fontWeight} · 줄 ${e.lineHeight==="normal"?"보통":o(e.lineHeight)+"px"} · 자간 ${e.letterSpacing==="normal"?"0":e.letterSpacing}</code>`})),t}},d=["Overview"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Overview',
  render: () => {
    const el = document.createElement('div');
    el.innerHTML = SAMPLES.map(([t, cls, html]) => \`<div class="ds-type"><code>\${t} · \${cls}</code><div class="ds-s">\${html()}</div><div class="ds-m"></div></div>\`).join('');
    requestAnimationFrame(() => el.querySelectorAll('.ds-type').forEach((row, i) => {
      const tgt = row.querySelector('.ds-s ' + SAMPLES[i][3]) || row.querySelector('.ds-s *');
      if (!tgt) return;
      const c = getComputedStyle(tgt);
      row.querySelector('.ds-m').innerHTML = \`<code>\${R(c.fontSize)}px · 굵기 \${c.fontWeight} · 줄 \${c.lineHeight === 'normal' ? '보통' : R(c.lineHeight) + 'px'} · 자간 \${c.letterSpacing === 'normal' ? '0' : c.letterSpacing}</code>\`;
    }));
    return el;
  }
}`,...c.parameters?.docs?.source}}};export{c as Overview,d as __namedExportsOrder,i as default};
