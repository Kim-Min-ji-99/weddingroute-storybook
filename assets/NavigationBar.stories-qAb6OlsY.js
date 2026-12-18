import{C as p}from"./curated-DcMRQNMj.js";import{renderComp as r}from"./catalog-BcNl72Nj.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-CkWJIB4H.js";import"./taxonomy-PEG_myjs.js";const u=p.NavigationBar||{},l={title:"Components/NavigationBar",tags:["autodocs"],parameters:{docs:{description:{component:`**상단 바** — 화면 맨 위 — 뒤로 · 제목 · 오른쪽 플랜 표시(nav), 탭 화면 머리(top)예요.

**쓰는 규칙**

- 탭 화면은 로고 · 다른 화면은 뒤로 + 제목

### 시안에서 모은 같은 종류 · 3개

왼쪽 목록에서 하나씩 열어 '모양' 컨트롤로 변형을 봐요.

| 클래스 | 화면 묶음 | 쓰인 횟수 | 모양 | 원본 |
|---|---|---|---|---|
| \`.nav\` | 탐색 | 442 | 1 | \`base.css\` |
| \`.top\` | 홈 | 59 | 2 | \`base.css\` |
| \`.pp-top\` | 내 정보 | 4 | 2 | \`63_start_plan.css\` |`}}}},s=u.Default,n=u.TabHeader,o={name:".nav · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.nav` · web-prototype/styles/base.css · 모양 1가지 · 442번 쓰임 · 화면 221곳: account, after, afterob, afterparty, bfbudget, bfbudget0, bfscore, bless, blessready, blessside, bouquet, bqgallery, budget, budgetdash, budgetfit, budgetitem …"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>r("nav",e.모양)},t={name:".top · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.top` · web-prototype/styles/base.css · 모양 2가지 · 59번 쓰임 · 화면 22곳: blessdone, cheongmo, cmday, cmdone, cmresult, home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, leavedone, login, meetdone, parentshare …"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. 기본 · 시트"}},options:[0,1]}},render:e=>r("top",e.모양)},a={name:".pp-top · 내 정보",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pp-top` · web-prototype/styles/63_start_plan.css · 모양 2가지 · 4번 쓰임 · 화면 2곳: mind, proposal"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. x3-headed",1:"2. mi-top x3-headed"}},options:[0,1]}},render:e=>r("pp-top",e.모양)},b=["Default","TabHeader","H_nav","H_top","H_pp_top"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"K.Default",...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"K.TabHeader",...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: ".nav · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.nav\` · web-prototype/styles/base.css · 모양 1가지 · 442번 쓰임 · 화면 221곳: account, after, afterob, afterparty, bfbudget, bfbudget0, bfscore, bless, blessready, blessside, bouquet, bqgallery, budget, budgetdash, budgetfit, budgetitem …"
      }
    }
  },
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      description: '시안에서 본 모양(변형)',
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("nav", a.모양)
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: ".top · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.top\` · web-prototype/styles/base.css · 모양 2가지 · 59번 쓰임 · 화면 22곳: blessdone, cheongmo, cmday, cmdone, cmresult, home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, leavedone, login, meetdone, parentshare …"
      }
    }
  },
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      description: '시안에서 본 모양(변형)',
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본",
          "1": "2. 기본 · 시트"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("top", a.모양)
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: ".pp-top · 내 정보",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pp-top\` · web-prototype/styles/63_start_plan.css · 모양 2가지 · 4번 쓰임 · 화면 2곳: mind, proposal"
      }
    }
  },
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      description: '시안에서 본 모양(변형)',
      control: {
        type: 'select',
        labels: {
          "0": "1. x3-headed",
          "1": "2. mi-top x3-headed"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("pp-top", a.모양)
}`,...a.parameters?.docs?.source}}};export{s as Default,o as H_nav,a as H_pp_top,t as H_top,n as TabHeader,b as __namedExportsOrder,l as default};
