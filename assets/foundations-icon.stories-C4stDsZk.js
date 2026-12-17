import{i as B}from"./iframe-CjZPpclK.js";import"./preload-helper-PPVm8Dsz.js";const i={right:1,left:1,arrow:1,x:1,up:1,down:1,more:1,minus:1},m={title:"기초/아이콘 · 그림",parameters:{frame:"none",docs:{description:{component:"아이콘은 `I('이름')` 하나로 그려요. 한 아이콘 안에 **글래스(유리)** 와 **선** 두 모양이 같이 들어 있고, 어느 쪽을 보일지는 자리가 정해요(styles/99z_glass.css). 글래스: 아이콘 박스(.ib) · 줄 버튼 · 타일 · 상단 아이콘 버튼 · 탐색 단계(탭바는 면 아이콘 · 99zz_tabfill). 선: 버튼 · 칩 · 글줄 안 · 14px(xs) · 화살표 · ×. 섹션 제목 아이콘은 앱에서 숨겨요(v297). 아이콘을 누르면 코드가 복사돼요."}}}},c={name:"아이콘 · 글래스 + 선",args:{찾기:"",보기:"글래스 + 선"},argTypes:{보기:{control:"inline-radio",options:["글래스 + 선","글래스","선"]}},render:a=>{const n=window.__wrExtraIcons||{},e=B().filter(s=>!a.찾기||s.toLowerCase().includes(a.찾기.toLowerCase())),t=a.보기!=="선",C=a.보기!=="글래스",u=document.createElement("div");return u.className="ds-wide",u.setAttribute("data-ds-keep",""),u.innerHTML=`<h3 class="ds-h">아이콘 · ${e.length}개</h3><p class="ds-p">왼쪽 글래스(자리에 따라 30~52px) · 오른쪽 선(24px) · '선만'은 글래스가 없는 작은 기호예요 · 누르면 <code>I('이름')</code> 복사</p><div class="ds-grid" style="--ds-col:${t&&C?128:100}px">`+e.map(s=>`<div class="ds-cell"><button data-n="${s}"><span class="ds-pair">${t&&!i[s]?`<span class="ds-glass">${window.I(s)}</span>`:""}${C||i[s]?`<span class="ds-line">${window.I(s)}</span>`:""}</span><b>${s}</b><span>${i[s]?'<span class="ds-tag">선만</span> ':""}${n[s]?`<span class="ds-tag" title="${n[s].from}">덧붙임</span>`:""}</span></button></div>`).join("")+"</div>",u.addEventListener("click",s=>{const o=s.target.closest("button[data-n]");if(!o)return;const p=`I('${o.dataset.n}')`,l=()=>{o.querySelector("b").textContent="복사했어요",setTimeout(()=>o.querySelector("b").textContent=o.dataset.n,900)};(navigator.clipboard?navigator.clipboard.writeText(p):Promise.reject()).then(l,l)}),u}},r={name:"자리별 모양",parameters:{frame:"view"},args:{아이콘:"people"},argTypes:{아이콘:{control:"text",description:"아이콘 이름(위 목록에서 골라요)"}},render:a=>{const n=window.I,e=a.아이콘||"people";return`<p class="ds-p">같은 <code>I('${e}')</code> 이 자리마다 이렇게 보여요</p><div class="top"><b class="logo">웨딩루트</b><span class="tr"><button class="iconbtn" data-go="notif" aria-label="알림">${n("bell")}</button></span></div><button class="rowl" data-go="mycrew"><span class="ib">${n(e)}</span><span class="bd"><b>줄 버튼 · 글래스 40px</b><span>.rowl .ib</span></span>${n("right","s")}</button><div class="tiles" style="margin:8px 0 14px">${[e,"heart","cal","gift"].map(t=>`<button class="tile" data-go="${t}"><span class="ib">${n(t)}</span><span>타일</span></button>`).join("")}</div><div class="chips"><span class="chip">${n(e,"s")}칩 · 선</span><span class="chip on">${n("check","xs")}14px · 선</span></div><div class="sec"><button class="btn ghost sm">${n(e,"s")}버튼 · 선</button></div><p class="ds-p" style="margin-top:12px">앱 아래 탭바는 글래스가 아니라 면 아이콘이에요(screens/99zz_tabfill.js · TAB_FILL · v330) · 섹션 제목 아이콘은 숨겨요(v297)</p>`}},d={name:"그림(art)",render:()=>`<div class="ds-wide"><h3 class="ds-h">그림 · ${Object.keys(window.ART).length}개</h3><p class="ds-p">선 1.6 · 흰 면 + 한 가지 톤 · 로즈는 한 점만 · 주인공은 가운데 120px 안에</p><div class="ds-grid" style="--ds-col:150px">`+Object.keys(window.ART).sort().map(a=>`<div class="ds-cell"><div style="width:120px;height:120px;border-radius:14px;overflow:hidden">${window.art(a)}</div><b>${a}</b></div>`).join("")+"</div></div>"},x=["Icons","Places","Art"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: '아이콘 · 글래스 + 선',
  args: {
    찾기: '',
    보기: '글래스 + 선'
  },
  argTypes: {
    보기: {
      control: 'inline-radio',
      options: ['글래스 + 선', '글래스', '선']
    }
  },
  render: a => {
    const extra = window.__wrExtraIcons || {};
    const names = iconNames().filter(n => !a.찾기 || n.toLowerCase().includes(a.찾기.toLowerCase()));
    const showG = a.보기 !== '선',
      showL = a.보기 !== '글래스';
    const el = document.createElement('div');
    el.className = 'ds-wide';
    el.setAttribute('data-ds-keep', '');
    el.innerHTML = \`<h3 class="ds-h">아이콘 · \${names.length}개</h3><p class="ds-p">왼쪽 글래스(자리에 따라 30~52px) · 오른쪽 선(24px) · '선만'은 글래스가 없는 작은 기호예요 · 누르면 <code>I('이름')</code> 복사</p><div class="ds-grid" style="--ds-col:\${showG && showL ? 128 : 100}px">\` + names.map(n => \`<div class="ds-cell"><button data-n="\${n}"><span class="ds-pair">\${showG && !NOGL[n] ? \`<span class="ds-glass">\${window.I(n)}</span>\` : ''}\${showL || NOGL[n] ? \`<span class="ds-line">\${window.I(n)}</span>\` : ''}</span><b>\${n}</b><span>\${NOGL[n] ? '<span class="ds-tag">선만</span> ' : ''}\${extra[n] ? \`<span class="ds-tag" title="\${extra[n].from}">덧붙임</span>\` : ''}</span></button></div>\`).join('') + '</div>';
    el.addEventListener('click', e => {
      const b = e.target.closest('button[data-n]');
      if (!b) return;
      const code = \`I('\${b.dataset.n}')\`;
      const done = () => {
        b.querySelector('b').textContent = '복사했어요';
        setTimeout(() => b.querySelector('b').textContent = b.dataset.n, 900);
      };
      (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject()).then(done, done);
    });
    return el;
  }
}`,...c.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: '자리별 모양',
  parameters: {
    frame: 'view'
  },
  args: {
    아이콘: 'people'
  },
  argTypes: {
    아이콘: {
      control: 'text',
      description: '아이콘 이름(위 목록에서 골라요)'
    }
  },
  render: a => {
    const I = window.I,
      n = a.아이콘 || 'people';
    return \`<p class="ds-p">같은 <code>I('\${n}')</code> 이 자리마다 이렇게 보여요</p>\` + \`<div class="top"><b class="logo">웨딩루트</b><span class="tr"><button class="iconbtn" data-go="notif" aria-label="알림">\${I('bell')}</button></span></div>\` + \`<button class="rowl" data-go="mycrew"><span class="ib">\${I(n)}</span><span class="bd"><b>줄 버튼 · 글래스 40px</b><span>.rowl .ib</span></span>\${I('right', 's')}</button>\` + \`<div class="tiles" style="margin:8px 0 14px">\${[n, 'heart', 'cal', 'gift'].map(k => \`<button class="tile" data-go="\${k}"><span class="ib">\${I(k)}</span><span>타일</span></button>\`).join('')}</div>\` + \`<div class="chips"><span class="chip">\${I(n, 's')}칩 · 선</span><span class="chip on">\${I('check', 'xs')}14px · 선</span></div>\` + \`<div class="sec"><button class="btn ghost sm">\${I(n, 's')}버튼 · 선</button></div>\` + \`<p class="ds-p" style="margin-top:12px">앱 아래 탭바는 글래스가 아니라 면 아이콘이에요(screens/99zz_tabfill.js · TAB_FILL · v330) · 섹션 제목 아이콘은 숨겨요(v297)</p>\`;
  }
}`,...r.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: '그림(art)',
  render: () => \`<div class="ds-wide"><h3 class="ds-h">그림 · \${Object.keys(window.ART).length}개</h3><p class="ds-p">선 1.6 · 흰 면 + 한 가지 톤 · 로즈는 한 점만 · 주인공은 가운데 120px 안에</p><div class="ds-grid" style="--ds-col:150px">\` + Object.keys(window.ART).sort().map(k => \`<div class="ds-cell"><div style="width:120px;height:120px;border-radius:14px;overflow:hidden">\${window.art(k)}</div><b>\${k}</b></div>\`).join('') + '</div></div>'
}`,...d.parameters?.docs?.source}}};export{d as Art,c as Icons,r as Places,x as __namedExportsOrder,m as default};
