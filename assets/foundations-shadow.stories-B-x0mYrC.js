const x=/(^|[\s,>+~(])(\.(ds-|sb-|css-|docs-|docblock|os-)|#storybook)/;function D(n){const u=[];let e=0,C="";for(const t of n)t==="("&&e++,t===")"&&e--,t===","&&!e?(u.push(C.trim()),C=""):C+=t;return C.trim()&&u.push(C.trim()),u}function A(n){if(/var\(--ring-/.test(n))return"line";if(/var\(--sh(-\w+)?\)/.test(n))return"shadow";const u=n.replace(/(rgba?|hsla?|var)\([^)]*\)/g," ").replace(/inset/," ").trim().split(/\s+/).filter(s=>/^-?[\d.]+(px)?$/.test(s)).map(parseFloat),[e=0,C=0,t=0]=u;return/inset/.test(n)||e===0&&C===0&&t===0?"line":"shadow"}function p(){const n=new Map;for(const u of document.styleSheets){if(u.ownerNode&&u.ownerNode.hasAttribute&&u.ownerNode.hasAttribute("data-emotion"))continue;let e;try{e=u.cssRules}catch{continue}const C=t=>{for(const s of t){if(s.cssRules&&!s.style){C(s.cssRules);continue}if(!s.style||!s.selectorText||x.test(s.selectorText))continue;const c=s.style.getPropertyValue("box-shadow").trim();if(!(!c||c==="none"))for(const o of D(c)){if(/^var\(--(ring-\w+|sh)\)$/.test(o)||o.startsWith("--")){const a=n.get(o)||{n:0,sel:[]};a.n++,a.sel.length<3&&a.sel.push(s.selectorText),n.set(o,a);continue}const i=n.get(o)||{n:0,sel:[]};i.n++,i.sel.length<3&&i.sel.push(s.selectorText),n.set(o,i)}}};C(e)}return[...n].map(([u,e])=>({v:u,kind:A(u),...e})).sort((u,e)=>e.n-u.n)}const B=n=>window.esc(n),h=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim(),d=(n,u,e,C)=>`<div class="ds-cell" style="background:transparent;box-shadow:none"><div style="width:120px;height:80px;border-radius:16px;background:#fff;box-shadow:${n}"></div><b>${u}</b><code style="max-width:200px">${B(e)}</code>${C?`<span>${C}</span>`:""}</div>`,v={title:"Foundation/Drop Shadow",parameters:{frame:"none",layout:"padded",docs:{description:{component:"그림자는 두 형식으로 나눠요. **Shadow**: 퍼지는 그림자 6단계(`--sh`(기본 · 카드) · `--sh-xs` · `--sh-sm` · `--sh-md` · `--sh-lg` · `--sh-key`). **Line**: 흐림 없이 테두리처럼 그리는 그림자 4개(`--ring-line` 칸 테두리 · `--ring-ink` 고른 상태 · `--ring-key` 지금 · 키컬러 — 안쪽(inset) 1.5px, `--ring-halo` 지금 단계 점 · 포커스 둘레 — 바깥 4px 연분홍). 시안의 그림자 · 라인은 모두 이 10개 토큰(또는 둘을 겹친 것)만 써요 — 토큰이 아닌 값은 가까운 토큰으로 바꿨고, 흰 틈(겹친 아바타 · 아이콘 위 점)은 그림자 대신 outline 흰 선으로 그려요. 숫자는 시안 CSS에 실제로 쓰인 곳을 센 거예요(Storybook 자체 스타일은 빼고)."}}}},l={name:"Shadow · 그림자 형식",args:{개수:12},argTypes:{개수:{control:{type:"range",min:4,max:40,step:4}}},render:n=>{const u=p(),e=s=>(u.find(c=>c.v===`var(${s})`)||{n:0}).n,C=[["--sh","기본 · 카드 · 칩 · 타일"],["--sh-xs","토글 손잡이 · 작은 점"],["--sh-sm","칩 · 작은 카드 들림"],["--sh-md","떠 있는 카드 · 팝오버"],["--sh-lg","플로팅 버튼 · 큰 카드"],["--sh-key","키컬러 버튼 · 장미색 그림자"]],t=u.filter(s=>s.kind==="shadow"&&!/^var\(--sh/.test(s.v)).slice(0,n.개수);return'<div class="ds-wide"><section class="ds-csec"><h3>Shadow</h3><p class="ds-csub">퍼지는 그림자 · 토큰 6개(기본 → 작은 것 → 큰 것)</p><p class="ds-p">시안의 퍼지는 그림자를 흐림 크기로 묶어 6개로 합쳤어요. 폰 틀 · 어두운 발표 화면 · 위로 드리우는 시트처럼 따로 쓰던 그림자도 가까운 토큰(--sh-lg · --sh-sm · --sh-xs)으로 바꿨어요.</p><div class="ds-grid" style="--ds-col:220px">'+C.map(([s,c])=>d(`var(${s})`,s,h(s),`${c} · 시안 ${e(s)}곳`)).join("")+"</div></section>"+(t.length?'<section class="ds-csec"><h3>토큰 밖 그림자</h3><p class="ds-csub">시안 CSS에 남은 값 · 가까운 토큰으로 바꿔야 해요</p><div class="ds-grid" style="--ds-col:220px">'+t.map(s=>d(s.v,`${s.n}번`,s.v,B(s.sel.join(" · ")).slice(0,100))).join("")+"</div></section>":'<section class="ds-csec"><h3>토큰 밖 그림자 · 0개</h3><p class="ds-csub">시안 CSS를 셌을 때 모두 위 토큰이에요</p></section>')+"</div>"}},r={name:"Line · 라인 형식",args:{개수:12},argTypes:{개수:{control:{type:"range",min:4,max:40,step:4}}},render:n=>{const u=p(),e=s=>(u.find(c=>c.v===`var(${s})`)||{n:0}).n,C=[["--ring-line","칸 테두리 · 카드 · 빈 칸 · 안 고른 체크"],["--ring-ink","고른 상태 · on · 미리 보는 날"],["--ring-key","지금 · 키컬러 · 빈 역할 · 입력칸 쓰는 중"],["--ring-halo","지금 단계 점 · 고른 아이콘 둘레 · 입력 포커스"]],t=u.filter(s=>s.kind==="line"&&!/^var\(--ring-/.test(s.v)).slice(0,n.개수);return'<div class="ds-wide"><section class="ds-csec"><h3>Line</h3><p class="ds-csub">테두리 그림자 · 토큰 4개 · inset 1.5px 3개 + 바깥 4px 후광 1개</p><div class="ds-grid" style="--ds-col:220px">'+C.map(([s,c])=>d(`var(${s})`,s,h(s),`${c} · 시안 ${e(s)}곳`)).join("")+"</div></section>"+(t.length?'<section class="ds-csec"><h3>토큰 밖 라인</h3><p class="ds-csub">시안 CSS에 남은 값 · 가까운 토큰으로 바꿔야 해요</p><div class="ds-grid" style="--ds-col:220px">'+t.map(s=>d(s.v,`${s.n}번`,s.v,B(s.sel.join(" · ")).slice(0,100))).join("")+"</div></section>":'<section class="ds-csec"><h3>토큰 밖 라인 · 0개</h3><p class="ds-csub">시안 CSS를 셌을 때 모두 위 토큰이에요</p></section>')+"</div>"}},g=["Shadow","Line"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
    const toks = [['--sh', '기본 · 카드 · 칩 · 타일'], ['--sh-xs', '토글 손잡이 · 작은 점'], ['--sh-sm', '칩 · 작은 카드 들림'], ['--sh-md', '떠 있는 카드 · 팝오버'], ['--sh-lg', '플로팅 버튼 · 큰 카드'], ['--sh-key', '키컬러 버튼 · 장미색 그림자']];
    const list = all.filter(x => x.kind === 'shadow' && !/^var\\(--sh/.test(x.v)).slice(0, a.개수);
    return \`<div class="ds-wide"><section class="ds-csec"><h3>Shadow</h3><p class="ds-csub">퍼지는 그림자 · 토큰 6개(기본 → 작은 것 → 큰 것)</p><p class="ds-p">시안의 퍼지는 그림자를 흐림 크기로 묶어 6개로 합쳤어요. 폰 틀 · 어두운 발표 화면 · 위로 드리우는 시트처럼 따로 쓰던 그림자도 가까운 토큰(--sh-lg · --sh-sm · --sh-xs)으로 바꿨어요.</p><div class="ds-grid" style="--ds-col:220px">\` + toks.map(([k, use]) => box(\`var(\${k})\`, k, cssv(k), \`\${use} · 시안 \${n(k)}곳\`)).join('') + '</div></section>' + (list.length ? \`<section class="ds-csec"><h3>토큰 밖 그림자</h3><p class="ds-csub">시안 CSS에 남은 값 · 가까운 토큰으로 바꿔야 해요</p><div class="ds-grid" style="--ds-col:220px">\` + list.map(x => box(x.v, \`\${x.n}번\`, x.v, esc(x.sel.join(' · ')).slice(0, 100))).join('') + '</div></section>' : \`<section class="ds-csec"><h3>토큰 밖 그림자 · 0개</h3><p class="ds-csub">시안 CSS를 셌을 때 모두 위 토큰이에요</p></section>\`) + '</div>';
  }
}`,...l.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
    const toks = [['--ring-line', '칸 테두리 · 카드 · 빈 칸 · 안 고른 체크'], ['--ring-ink', '고른 상태 · on · 미리 보는 날'], ['--ring-key', '지금 · 키컬러 · 빈 역할 · 입력칸 쓰는 중'], ['--ring-halo', '지금 단계 점 · 고른 아이콘 둘레 · 입력 포커스']];
    const list = all.filter(x => x.kind === 'line' && !/^var\\(--ring-/.test(x.v)).slice(0, a.개수);
    return \`<div class="ds-wide"><section class="ds-csec"><h3>Line</h3><p class="ds-csub">테두리 그림자 · 토큰 4개 · inset 1.5px 3개 + 바깥 4px 후광 1개</p><div class="ds-grid" style="--ds-col:220px">\` + toks.map(([k, use]) => box(\`var(\${k})\`, k, cssv(k), \`\${use} · 시안 \${n(k)}곳\`)).join('') + '</div></section>' + (list.length ? \`<section class="ds-csec"><h3>토큰 밖 라인</h3><p class="ds-csub">시안 CSS에 남은 값 · 가까운 토큰으로 바꿔야 해요</p><div class="ds-grid" style="--ds-col:220px">\` + list.map(x => box(x.v, \`\${x.n}번\`, x.v, esc(x.sel.join(' · ')).slice(0, 100))).join('') + '</div></section>' : \`<section class="ds-csec"><h3>토큰 밖 라인 · 0개</h3><p class="ds-csub">시안 CSS를 셌을 때 모두 위 토큰이에요</p></section>\`) + '</div>';
  }
}`,...r.parameters?.docs?.source}}};export{r as Line,l as Shadow,g as __namedExportsOrder,v as default};
