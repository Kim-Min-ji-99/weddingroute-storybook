const v=/(^|[\s,>+~(])\.(ds-|sb-|css-|docs-|docblock|os-)/;function B(e){const n=[];let u=0,o="";for(const t of e)t==="("&&u++,t===")"&&u--,t===","&&!u?(n.push(o.trim()),o=""):o+=t;return o.trim()&&n.push(o.trim()),n}function g(e){if(/var\(--ring-/.test(e))return"line";if(/var\(--sh\)/.test(e))return"shadow";const n=e.replace(/(rgba?|hsla?|var)\([^)]*\)/g," ").replace(/inset/," ").trim().split(/\s+/).filter(s=>/^-?[\d.]+(px)?$/.test(s)).map(parseFloat),[u=0,o=0,t=0]=n;return/inset/.test(e)||u===0&&o===0&&t===0?"line":"shadow"}function x(){const e=new Map;for(const n of document.styleSheets){if(n.ownerNode&&n.ownerNode.hasAttribute&&n.ownerNode.hasAttribute("data-emotion"))continue;let u;try{u=n.cssRules}catch{continue}const o=t=>{for(const s of t){if(s.cssRules&&!s.style){o(s.cssRules);continue}if(!s.style||!s.selectorText||v.test(s.selectorText))continue;const c=s.style.getPropertyValue("box-shadow").trim();if(!(!c||c==="none"))for(const i of B(c)){if(/^var\(--(ring-\w+|sh)\)$/.test(i)||i.startsWith("--")){const a=e.get(i)||{n:0,sel:[]};a.n++,a.sel.length<3&&a.sel.push(s.selectorText),e.set(i,a);continue}const r=e.get(i)||{n:0,sel:[]};r.n++,r.sel.length<3&&r.sel.push(s.selectorText),e.set(i,r)}}};o(u)}return[...e].map(([n,u])=>({v:n,kind:g(n),...u})).sort((n,u)=>u.n-n.n)}const p=e=>window.esc(e),h=e=>getComputedStyle(document.documentElement).getPropertyValue(e).trim(),C=(e,n,u,o)=>`<div class="ds-cell" style="background:transparent;box-shadow:none"><div style="width:120px;height:80px;border-radius:16px;background:#fff;box-shadow:${e}"></div><b>${n}</b><code style="max-width:200px">${p(u)}</code>${o?`<span>${o}</span>`:""}</div>`,m={title:"Foundation/Drop Shadow",parameters:{frame:"none",docs:{description:{component:"그림자는 두 형식으로 나눠요. **Shadow**: 퍼지는 그림자(`--sh` 하나가 기본 · 카드 · 칩 · 타일). **Line**: 흐림 없이 테두리처럼 그리는 그림자(`--ring-line` 칸 테두리 · `--ring-ink` 고른 상태 · `--ring-key` 지금 · 키컬러) — 모두 안쪽(inset) 1.5px. 2026-12-18에 2px · 1px · 바깥 1px 회색을 1.5px 안쪽으로 합쳤어요. 아래 목록은 시안 CSS에 실제로 쓰인 값을 많이 쓴 순서예요(Storybook 자체 스타일은 빼고 셌어요)."}}}},d={name:"Shadow · 그림자 형식",args:{개수:12},argTypes:{개수:{control:{type:"range",min:4,max:40,step:4}}},render:e=>{const n=x(),u=n.find(t=>t.v==="var(--sh)"),o=n.filter(t=>t.kind==="shadow"&&t.v!=="var(--sh)").slice(0,e.개수);return`<div class="ds-wide"><section class="ds-csec"><h3>Shadow</h3><p class="ds-csub">퍼지는 그림자 · 토큰</p><div class="ds-grid" style="--ds-col:220px">${C("var(--sh)","--sh · 기본",h("--sh"),`카드 · 칩 · 타일 · 시안 ${u?u.n:0}곳`)}</div></section><section class="ds-csec"><h3>시안에서 쓰인 그림자</h3><p class="ds-csub">많이 쓴 순서 · --sh 는 빼고 · 숫자는 그 값을 쓴 CSS 규칙 수</p><div class="ds-grid" style="--ds-col:220px">`+o.map(t=>C(t.v,`${t.n}번`,t.v,p(t.sel.join(" · ")).slice(0,100))).join("")+"</div></section></div>"}},l={name:"Line · 라인 형식",args:{개수:12},argTypes:{개수:{control:{type:"range",min:4,max:40,step:4}}},render:e=>{const n=x(),u=s=>(n.find(c=>c.v===`var(${s})`)||{n:0}).n,o=[["--ring-line","칸 테두리 · 카드 · 빈 칸"],["--ring-ink","고른 상태 · on · 지금 단계"],["--ring-key","지금 · 키컬러 · 빈 역할"]],t=n.filter(s=>s.kind==="line"&&!/^var\(--ring-/.test(s.v)).slice(0,e.개수);return'<div class="ds-wide"><section class="ds-csec"><h3>Line</h3><p class="ds-csub">테두리 그림자 · 토큰 3개 · 모두 inset 1.5px</p><div class="ds-grid" style="--ds-col:220px">'+o.map(([s,c])=>C(`var(${s})`,s,h(s),`${c} · 시안 ${u(s)}곳`)).join("")+'</div></section><section class="ds-csec"><h3>아직 토큰이 아닌 라인</h3><p class="ds-csub">많이 쓴 순서 · 위 셋으로 합칠 수 있는지 봐요</p><div class="ds-grid" style="--ds-col:220px">'+t.map(s=>C(s.v,`${s.n}번`,s.v,p(s.sel.join(" · ")).slice(0,100))).join("")+"</div></section></div>"}},f=["Shadow","Line"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
    const tok = all.find(x => x.v === 'var(--sh)');
    const list = all.filter(x => x.kind === 'shadow' && x.v !== 'var(--sh)').slice(0, a.개수);
    return \`<div class="ds-wide"><section class="ds-csec"><h3>Shadow</h3><p class="ds-csub">퍼지는 그림자 · 토큰</p><div class="ds-grid" style="--ds-col:220px">\${box('var(--sh)', '--sh · 기본', cssv('--sh'), \`카드 · 칩 · 타일 · 시안 \${tok ? tok.n : 0}곳\`)}</div></section>\` + \`<section class="ds-csec"><h3>시안에서 쓰인 그림자</h3><p class="ds-csub">많이 쓴 순서 · --sh 는 빼고 · 숫자는 그 값을 쓴 CSS 규칙 수</p><div class="ds-grid" style="--ds-col:220px">\` + list.map(x => box(x.v, \`\${x.n}번\`, x.v, esc(x.sel.join(' · ')).slice(0, 100))).join('') + '</div></section></div>';
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}};export{l as Line,d as Shadow,f as __namedExportsOrder,m as default};
