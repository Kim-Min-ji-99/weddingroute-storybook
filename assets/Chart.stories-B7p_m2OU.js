import"./curated-DcMRQNMj.js";import{renderComp as o}from"./catalog-BcNl72Nj.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-CkWJIB4H.js";import"./taxonomy-PEG_myjs.js";const l={title:"Components/Chart",tags:["autodocs"],parameters:{docs:{description:{component:"**차트** — 도넛 · 범례처럼 나눠 보여 주는 그림이에요.\n\n**쓰는 규칙**\n\n- 색은 브랜드 팔레트 안에서\n\n### 시안에서 모은 같은 종류 · 4개\n\n왼쪽 목록에서 하나씩 열어 '모양' 컨트롤로 변형을 봐요.\n\n| 클래스 | 화면 묶음 | 쓰인 횟수 | 모양 | 원본 |\n|---|---|---|---|---|\n| `.dp-legend` | 탐색 | 2 | 1 | `63_start_plan.css` |\n| `.hma-legend` | 탐색 | 2 | 1 | `81_halltype.css` |\n| `.donut` | 결정함 | 1 | 1 | `base.css` |\n| `.legend` | 결정함 | 1 | 1 | `base.css` |"}}}},n={name:"Default · .dp-legend",parameters:{frame:"none",docs:{description:{story:"`.dp-legend` · web-prototype/styles/63_start_plan.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: dayplan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>o("dp-legend",e.모양)},s={name:".hma-legend · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.hma-legend` · web-prototype/styles/81_halltype.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: hallmapall"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>o("hma-legend",e.모양)},r={name:".donut · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.donut` · web-prototype/styles/base.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: budget"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>o("donut",e.모양)},t={name:".legend · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.legend` · web-prototype/styles/base.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: budget"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. dc-legend"}},options:[0]}},render:e=>o("legend",e.모양)},c=["Default","H_hma_legend","H_donut","H_legend"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "Default · .dp-legend",
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.dp-legend\` · web-prototype/styles/63_start_plan.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: dayplan"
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
  render: a => renderComp("dp-legend", a.모양)
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: ".hma-legend · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hma-legend\` · web-prototype/styles/81_halltype.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: hallmapall"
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
  render: a => renderComp("hma-legend", a.모양)
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".donut · 결정함",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.donut\` · web-prototype/styles/base.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: budget"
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
  render: a => renderComp("donut", a.모양)
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: ".legend · 결정함",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.legend\` · web-prototype/styles/base.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: budget"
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
          "0": "1. dc-legend"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("legend", a.모양)
}`,...t.parameters?.docs?.source}}};export{n as Default,r as H_donut,s as H_hma_legend,t as H_legend,c as __namedExportsOrder,l as default};
