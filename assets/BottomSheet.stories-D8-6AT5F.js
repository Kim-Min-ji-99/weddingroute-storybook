import{C as u}from"./curated-DVWPQSIX.js";import{r as a}from"./catalog-BWR7Fp1R.js";import"./iframe-CPCulJ23.js";import"./preload-helper-PPVm8Dsz.js";const p=u.BottomSheet||{},l={title:"Components/BottomSheet",tags:["autodocs"],parameters:{docs:{description:{component:"**아래 시트** — 아래에서 올라오는 시트예요(보내기 · 고르기 · 확인).\n\n**쓰는 규칙**\n\n- 보내기 시트: 카카오톡으로 내가 보내기는 늘 무료 · 자동 모으기는 프리미엄\n\n### 시안에서 모은 같은 종류 · 4개\n\n왼쪽 목록에서 하나씩 열어 '모양' 컨트롤로 변형을 봐요.\n\n| 클래스 | 화면 묶음 | 쓰인 횟수 | 모양 | 원본 |\n|---|---|---|---|---|\n| `.mfx-sheet` | 탐색 | 16 | 2 | `96_meetprep2.css` |\n| `.sendprev` | 탐색 | 3 | 1 | `base.css` |\n| `.sendopt` | 탐색 | 2 | 2 | `base.css` |\n| `.mfl-sheet` | 탐색 | 2 | 1 | `96_meetprep.css` |"}}}},s=p.SendSheet,n={name:".mfx-sheet · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.mfx-sheet` · web-prototype/styles/96_meetprep2.css · 모양 2가지 · 16번 쓰임 · 화면 2곳: mfexport, webmeet"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. c1 cols",1:"2. c3 cols"}},options:[0,1]}},render:e=>a("mfx-sheet",e.모양)},r={name:".sendprev · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.sendprev` · web-prototype/styles/base.css · 모양 1가지 · 3번 쓰임 · 화면 3곳: dayplan, dressresult, parentshare"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본 · 시트"}},options:[0]}},render:e=>a("sendprev",e.모양)},t={name:".sendopt · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.sendopt` · web-prototype/styles/base.css · 모양 2가지 · 2번 쓰임 · 화면 1곳: cheongmo"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본 · 시트",1:"2. on · 시트"}},options:[0,1]}},render:e=>a("sendopt",e.모양)},o={name:".mfl-sheet · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.mfl-sheet` · web-prototype/styles/96_meetprep.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: mfleaflet"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>a("mfl-sheet",e.모양)},B=["SendSheet","H_mfx_sheet","H_sendprev","H_sendopt","H_mfl_sheet"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"K.SendSheet",...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: ".mfx-sheet · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.mfx-sheet\` · web-prototype/styles/96_meetprep2.css · 모양 2가지 · 16번 쓰임 · 화면 2곳: mfexport, webmeet"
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
          "0": "1. c1 cols",
          "1": "2. c3 cols"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("mfx-sheet", a.모양)
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".sendprev · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.sendprev\` · web-prototype/styles/base.css · 모양 1가지 · 3번 쓰임 · 화면 3곳: dayplan, dressresult, parentshare"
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
          "0": "1. 기본 · 시트"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("sendprev", a.모양)
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: ".sendopt · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.sendopt\` · web-prototype/styles/base.css · 모양 2가지 · 2번 쓰임 · 화면 1곳: cheongmo"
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
          "0": "1. 기본 · 시트",
          "1": "2. on · 시트"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("sendopt", a.모양)
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: ".mfl-sheet · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.mfl-sheet\` · web-prototype/styles/96_meetprep.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: mfleaflet"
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
  render: a => renderComp("mfl-sheet", a.모양)
}`,...o.parameters?.docs?.source}}};export{o as H_mfl_sheet,n as H_mfx_sheet,t as H_sendopt,r as H_sendprev,s as SendSheet,B as __namedExportsOrder,l as default};
