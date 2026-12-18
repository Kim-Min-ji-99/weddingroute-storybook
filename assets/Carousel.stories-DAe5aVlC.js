import"./curated-DcMRQNMj.js";import{renderComp as o}from"./catalog-BcNl72Nj.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-CkWJIB4H.js";import"./taxonomy-PEG_myjs.js";const c={title:"Components/Carousel",tags:["autodocs"],parameters:{docs:{description:{component:`**넘겨 보기** — 카드를 옆으로 넘겨 봐요(발표 슬라이드 · 스와이프 카드).

**쓰는 규칙**

- 점으로 몇 장째인지 보여 줘요

### 시안에서 모은 같은 종류 · 2개

왼쪽 목록에서 하나씩 열어 '모양' 컨트롤로 변형을 봐요.

| 클래스 | 화면 묶음 | 쓰인 횟수 | 모양 | 원본 |
|---|---|---|---|---|
| \`.hscroll\` | 홈 | 20 | 2 | \`base.css\` |
| \`.psw-ctl\` | 탐색 | 2 | 1 | \`modules/progswipe.css\` |`}}}},e={name:"Default · .hscroll",parameters:{frame:"none",docs:{description:{story:"`.hscroll` · web-prototype/styles/base.css · 모양 2가지 · 20번 쓰임 · 화면 10곳: dresscompare, explore, home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. hk-row",1:"2. dm-cmp"}},options:[0,1]}},render:n=>o("hscroll",n.모양)},s={name:".psw-ctl · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.psw-ctl` · web-prototype/modules/progswipe.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: progswipe"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:n=>o("psw-ctl",n.모양)},l=["Default","H_psw_ctl"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: "Default · .hscroll",
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hscroll\` · web-prototype/styles/base.css · 모양 2가지 · 20번 쓰임 · 화면 10곳: dresscompare, explore, home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner"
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
          "0": "1. hk-row",
          "1": "2. dm-cmp"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("hscroll", a.모양)
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: ".psw-ctl · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.psw-ctl\` · web-prototype/modules/progswipe.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: progswipe"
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
  render: a => renderComp("psw-ctl", a.모양)
}`,...s.parameters?.docs?.source}}};export{e as Default,s as H_psw_ctl,l as __namedExportsOrder,c as default};
