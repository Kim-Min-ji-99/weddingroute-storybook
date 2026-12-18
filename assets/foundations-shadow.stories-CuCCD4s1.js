const h=/(^|[\s,>+~(])(\.(ds-|sb-|css-|docs-|docblock|os-)|#storybook)/;function v(n){const u=[];let e=0,t="";for(const C of n)C==="("&&e++,C===")"&&e--,C===","&&!e?(u.push(t.trim()),t=""):t+=C;return t.trim()&&u.push(t.trim()),u}function D(n){if(/var\(--ring-/.test(n))return"line";if(/var\(--sh\)/.test(n))return"shadow";const u=n.replace(/(rgba?|hsla?|var)\([^)]*\)/g," ").replace(/inset/," ").trim().split(/\s+/).filter(s=>/^-?[\d.]+(px)?$/.test(s)).map(parseFloat),[e=0,t=0,C=0]=u;return/inset/.test(n)||e===0&&t===0&&C===0?"line":"shadow"}function p(){const n=new Map;for(const u of document.styleSheets){if(u.ownerNode&&u.ownerNode.hasAttribute&&u.ownerNode.hasAttribute("data-emotion"))continue;let e;try{e=u.cssRules}catch{continue}const t=C=>{for(const s of C){if(s.cssRules&&!s.style){t(s.cssRules);continue}if(!s.style||!s.selectorText||h.test(s.selectorText))continue;const o=s.style.getPropertyValue("box-shadow").trim();if(!(!o||o==="none"))for(const c of v(o)){if(/^var\(--(ring-\w+|sh)\)$/.test(c)||c.startsWith("--")){const a=n.get(c)||{n:0,sel:[]};a.n++,a.sel.length<3&&a.sel.push(s.selectorText),n.set(c,a);continue}const i=n.get(c)||{n:0,sel:[]};i.n++,i.sel.length<3&&i.sel.push(s.selectorText),n.set(c,i)}}};t(e)}return[...n].map(([u,e])=>({v:u,kind:D(u),...e})).sort((u,e)=>e.n-u.n)}const B=n=>window.esc(n),x=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim(),l=(n,u,e,t)=>`<div class="ds-cell" style="background:transparent;box-shadow:none"><div style="width:120px;height:80px;border-radius:16px;background:#fff;box-shadow:${n}"></div><b>${u}</b><code style="max-width:200px">${B(e)}</code>${t?`<span>${t}</span>`:""}</div>`,m={title:"Foundation/Drop Shadow",parameters:{frame:"none",layout:"padded",docs:{description:{component:"그림자는 두 형식으로 나눠요. **Shadow**: 퍼지는 그림자 6단계(`--sh-xs` · `--sh-sm` · `--sh`(카드 기본) · `--sh-md` · `--sh-lg` · `--sh-key`). **Line**: 흐림 없이 테두리처럼 그리는 그림자(`--ring-line` 칸 테두리 · `--ring-ink` 고른 상태 · `--ring-key` 지금 · 키컬러) — 모두 안쪽(inset) 1.5px. 2026-12-18에 2px · 1px · 바깥 1px 회색을 1.5px 안쪽으로 합쳤어요. 아래 목록은 시안 CSS에 실제로 쓰인 값을 많이 쓴 순서예요(Storybook 자체 스타일은 빼고 셌어요)."}}}},r={name:"Shadow · 그림자 형식",args:{개수:12},argTypes:{개수:{control:{type:"range",min:4,max:40,step:4}}},render:n=>{const u=p(),e=s=>(u.find(o=>o.v===`var(${s})`)||{n:0}).n,t=[["--sh-xs","토글 손잡이 · 작은 점"],["--sh-sm","칩 · 작은 카드 들림"],["--sh","카드 기본 · 칩 · 타일"],["--sh-md","떠 있는 카드 · 팝오버"],["--sh-lg","플로팅 버튼 · 큰 카드"],["--sh-key","키컬러 버튼 · 장미색 그림자"]],C=u.filter(s=>s.kind==="shadow"&&!/^var\(--sh/.test(s.v)).slice(0,n.개수);return'<div class="ds-wide"><section class="ds-csec"><h3>Shadow</h3><p class="ds-csub">퍼지는 그림자 · 토큰 6개(작은 것 → 큰 것)</p><p class="ds-p">2026-12-18에 시안의 퍼지는 그림자 59가지를 흐림 크기로 묶고, 묶음마다 가장 많이 쓴 모양으로 합쳤어요.</p><div class="ds-grid" style="--ds-col:220px">'+t.map(([s,o])=>l(`var(${s})`,s,x(s),`${o} · 시안 ${e(s)}곳`)).join("")+'</div></section><section class="ds-csec"><h3>아직 토큰이 아닌 그림자</h3><p class="ds-csub">일부러 남긴 것 · 폰 틀 · 어두운 발표 화면 · 위로 드리우는 그림자 등</p><div class="ds-grid" style="--ds-col:220px">'+C.map(s=>l(s.v,`${s.n}번`,s.v,B(s.sel.join(" · ")).slice(0,100))).join("")+"</div></section></div>"}},d={name:"Line · 라인 형식",args:{개수:12},argTypes:{개수:{control:{type:"range",min:4,max:40,step:4}}},render:n=>{const u=p(),e=s=>(u.find(o=>o.v===`var(${s})`)||{n:0}).n,t=[["--ring-line","칸 테두리 · 카드 · 빈 칸"],["--ring-ink","고른 상태 · on · 지금 단계"],["--ring-key","지금 · 키컬러 · 빈 역할"]],C=u.filter(s=>s.kind==="line"&&!/^var\(--ring-/.test(s.v)).slice(0,n.개수);return'<div class="ds-wide"><section class="ds-csec"><h3>Line</h3><p class="ds-csub">테두리 그림자 · 토큰 3개 · 모두 inset 1.5px</p><div class="ds-grid" style="--ds-col:220px">'+t.map(([s,o])=>l(`var(${s})`,s,x(s),`${o} · 시안 ${e(s)}곳`)).join("")+'</div></section><section class="ds-csec"><h3>아직 토큰이 아닌 라인</h3><p class="ds-csub">많이 쓴 순서 · 위 셋으로 합칠 수 있는지 봐요</p><div class="ds-grid" style="--ds-col:220px">'+C.map(s=>l(s.v,`${s.n}번`,s.v,B(s.sel.join(" · ")).slice(0,100))).join("")+"</div></section></div>"}},A=["Shadow","Line"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Shadow · 그림자 형식',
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
    const all = scan();
    const n = k => (all.find(x => x.v === \`var(\${k})\`) || {
      n: 0
    }).n;
    const toks = [['--sh-xs', '토글 손잡이 · 작은 점'], ['--sh-sm', '칩 · 작은 카드 들림'], ['--sh', '카드 기본 · 칩 · 타일'], ['--sh-md', '떠 있는 카드 · 팝오버'], ['--sh-lg', '플로팅 버튼 · 큰 카드'], ['--sh-key', '키컬러 버튼 · 장미색 그림자']];
    const list = all.filter(x => x.kind === 'shadow' && !/^var\\(--sh/.test(x.v)).slice(0, a.개수);
    return \`<div class="ds-wide"><section class="ds-csec"><h3>Shadow</h3><p class="ds-csub">퍼지는 그림자 · 토큰 6개(작은 것 → 큰 것)</p><p class="ds-p">2026-12-18에 시안의 퍼지는 그림자 59가지를 흐림 크기로 묶고, 묶음마다 가장 많이 쓴 모양으로 합쳤어요.</p><div class="ds-grid" style="--ds-col:220px">\` + toks.map(([k, use]) => box(\`var(\${k})\`, k, cssv(k), \`\${use} · 시안 \${n(k)}곳\`)).join('') + '</div></section>' + \`<section class="ds-csec"><h3>아직 토큰이 아닌 그림자</h3><p class="ds-csub">일부러 남긴 것 · 폰 틀 · 어두운 발표 화면 · 위로 드리우는 그림자 등</p><div class="ds-grid" style="--ds-col:220px">\` + list.map(x => box(x.v, \`\${x.n}번\`, x.v, esc(x.sel.join(' · ')).slice(0, 100))).join('') + '</div></section></div>';
  }
}`,...r.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Line · 라인 형식',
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
    const all = scan();
    const n = k => (all.find(x => x.v === \`var(\${k})\`) || {
      n: 0
    }).n;
    const toks = [['--ring-line', '칸 테두리 · 카드 · 빈 칸'], ['--ring-ink', '고른 상태 · on · 지금 단계'], ['--ring-key', '지금 · 키컬러 · 빈 역할']];
    const list = all.filter(x => x.kind === 'line' && !/^var\\(--ring-/.test(x.v)).slice(0, a.개수);
    return \`<div class="ds-wide"><section class="ds-csec"><h3>Line</h3><p class="ds-csub">테두리 그림자 · 토큰 3개 · 모두 inset 1.5px</p><div class="ds-grid" style="--ds-col:220px">\` + toks.map(([k, use]) => box(\`var(\${k})\`, k, cssv(k), \`\${use} · 시안 \${n(k)}곳\`)).join('') + '</div></section>' + \`<section class="ds-csec"><h3>아직 토큰이 아닌 라인</h3><p class="ds-csub">많이 쓴 순서 · 위 셋으로 합칠 수 있는지 봐요</p><div class="ds-grid" style="--ds-col:220px">\` + list.map(x => box(x.v, \`\${x.n}번\`, x.v, esc(x.sel.join(' · ')).slice(0, 100))).join('') + '</div></section></div>';
  }
}`,...d.parameters?.docs?.source}}};export{d as Line,r as Shadow,A as __namedExportsOrder,m as default};
