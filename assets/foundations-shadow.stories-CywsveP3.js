function l(){const o=new Map;for(const d of document.styleSheets){let n;try{n=d.cssRules}catch{continue}const u=t=>{for(const s of t){if(s.cssRules&&!s.style){u(s.cssRules);continue}if(!s.style)continue;const e=s.style.getPropertyValue("box-shadow").trim();if(!e||e==="none"||/inset/.test(e)&&!/,/.test(e)&&/0px 0px 0px/.test(e))continue;const a=o.get(e)||{n:0,sel:[]};a.n++,a.sel.length<3&&a.sel.push(s.selectorText),o.set(e,a)}};u(n)}return[...o].sort((d,n)=>n[1].n-d[1].n)}const r={title:"Foundation/Drop Shadow",parameters:{frame:"none",docs:{description:{component:"그림자는 토큰 `--sh` 하나가 기본이에요(카드 · 칩 · 타일 · 시트 위 카드). 떠 있는 것(폰 틀 · 토스트 · 플로팅 버튼)만 더 진하게 써요. 아래 목록은 시안 CSS에서 실제로 쓰인 그림자를 많이 쓴 순서로 모은 거예요."}}}},c={name:"Default",args:{개수:12},argTypes:{개수:{control:{type:"range",min:4,max:40,step:4}}},render:o=>{const d=getComputedStyle(document.documentElement).getPropertyValue("--sh").trim(),n=l().filter(([t])=>!/var\(--sh\)/.test(t)).slice(0,o.개수),u=(t,s,e)=>`<div class="ds-cell" style="background:transparent;box-shadow:none"><div style="width:120px;height:80px;border-radius:16px;background:#fff;box-shadow:${t}"></div><b>${s}</b><code style="max-width:180px">${window.esc(t)}</code>${e?`<span>${e}</span>`:""}</div>`;return`<div class="ds-wide"><h3 class="ds-h">토큰 · --sh</h3><div class="ds-grid" style="--ds-col:200px">${u("var(--sh)","--sh · 기본","카드 · 칩 · 타일")}</div><h3 class="ds-h">시안에서 쓰인 그림자 · 많이 쓴 순서</h3><p class="ds-p">숫자는 그 값을 쓴 CSS 규칙 수예요 · --sh 를 쓴 규칙은 빼고 셌어요</p><div class="ds-grid" style="--ds-col:200px">`+n.map(([t,s])=>u(t,`${s.n}번`,window.esc(s.sel.join(" · ")).slice(0,90))).join("")+`</div></div><code style="display:none">${d}</code>`}},i=["Default"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Default',
  args: {
    개수: 12
  },
  argTypes: {
    개수: {
      control: {
        type: 'range',
        min: 4,
        max: 40,
        step: 4
      }
    }
  },
  render: a => {
    const sh = getComputedStyle(document.documentElement).getPropertyValue('--sh').trim();
    const list = shadows().filter(([v]) => !/var\\(--sh\\)/.test(v)).slice(0, a.개수);
    const box = (v, title, sub) => \`<div class="ds-cell" style="background:transparent;box-shadow:none"><div style="width:120px;height:80px;border-radius:16px;background:#fff;box-shadow:\${v}"></div><b>\${title}</b><code style="max-width:180px">\${window.esc(v)}</code>\${sub ? \`<span>\${sub}</span>\` : ''}</div>\`;
    return \`<div class="ds-wide"><h3 class="ds-h">토큰 · --sh</h3><div class="ds-grid" style="--ds-col:200px">\${box('var(--sh)', '--sh · 기본', '카드 · 칩 · 타일')}</div>\` + \`<h3 class="ds-h">시안에서 쓰인 그림자 · 많이 쓴 순서</h3><p class="ds-p">숫자는 그 값을 쓴 CSS 규칙 수예요 · --sh 를 쓴 규칙은 빼고 셌어요</p><div class="ds-grid" style="--ds-col:200px">\` + list.map(([v, e]) => box(v, \`\${e.n}번\`, window.esc(e.sel.join(' · ')).slice(0, 90))).join('') + '</div></div>' + \`<code style="display:none">\${sh}</code>\`;
  }
}`,...c.parameters?.docs?.source}}};export{c as Default,i as __namedExportsOrder,r as default};
