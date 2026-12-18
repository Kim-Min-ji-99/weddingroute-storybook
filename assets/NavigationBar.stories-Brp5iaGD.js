import{C}from"./curated-DIUOdmt5.js";import{renderComp as n}from"./catalog-6hMZs7u2.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-ChjvDzoD.js";const c=C.NavigationBar||{},B={title:"Components/NavigationBar",tags:["autodocs"],parameters:{docs:{description:{component:"**상단 바** — 화면 맨 위 — 뒤로 · 제목 · 오른쪽 플랜 표시(nav), 탭 화면 머리(top)예요.\n\n**쓰는 규칙**\n\n- 탭 화면은 로고 · 다른 화면은 뒤로 + 제목\n\n### 시안에서 모은 같은 종류 · 5개\n\n왼쪽 목록에서 하나씩 열어 '모양' 컨트롤로 변형을 봐요.\n\n| 클래스 | 화면 묶음 | 쓰인 횟수 | 모양 | 원본 |\n|---|---|---|---|---|\n| `.nav` | 탐색 | 442 | 1 | `base.css` |\n| `.top` | 홈 | 59 | 2 | `base.css` |\n| `.pp-top` | 내 정보 | 4 | 2 | `63_start_plan.css` |\n| `.mfx-nav` | 탐색 | 2 | 1 | `96_mfexport.css` |\n| `.ra-top` | 탐색 | 2 | 1 | `97_rapport.css` |"}}}},s=c.Default,o=c.TabHeader,r={name:".nav · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.nav` · web-prototype/styles/base.css · 모양 1가지 · 442번 쓰임 · 화면 221곳: account, after, afterob, afterparty, bfbudget, bfbudget0, bfscore, bless, blessready, blessside, bouquet, bqgallery, budget, budgetdash, budgetfit, budgetitem …"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("nav",e.모양)},t={name:".top · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.top` · web-prototype/styles/base.css · 모양 2가지 · 59번 쓰임 · 화면 22곳: blessdone, cheongmo, cmday, cmdone, cmresult, home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, leavedone, login, meetdone, parentshare …"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. 기본 · 시트"}},options:[0,1]}},render:e=>n("top",e.모양)},a={name:".pp-top · 내 정보",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pp-top` · web-prototype/styles/63_start_plan.css · 모양 2가지 · 4번 쓰임 · 화면 2곳: mind, proposal"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. x3-headed",1:"2. mi-top x3-headed"}},options:[0,1]}},render:e=>n("pp-top",e.모양)},u={name:".mfx-nav · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.mfx-nav` · web-prototype/styles/96_mfexport.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: mfexport"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("mfx-nav",e.모양)},p={name:".ra-top · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ra-top` · web-prototype/styles/97_rapport.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: rapportpt"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("ra-top",e.모양)},A=["Default","TabHeader","H_nav","H_top","H_pp_top","H_mfx_nav","H_ra_top"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"K.Default",...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"K.TabHeader",...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: ".mfx-nav · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.mfx-nav\` · web-prototype/styles/96_mfexport.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: mfexport"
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
  render: a => renderComp("mfx-nav", a.모양)
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: ".ra-top · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ra-top\` · web-prototype/styles/97_rapport.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: rapportpt"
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
  render: a => renderComp("ra-top", a.모양)
}`,...p.parameters?.docs?.source}}};export{s as Default,u as H_mfx_nav,r as H_nav,a as H_pp_top,p as H_ra_top,t as H_top,o as TabHeader,A as __namedExportsOrder,B as default};
