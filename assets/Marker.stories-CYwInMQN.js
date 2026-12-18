import{C as u}from"./curated-CJ24rV4v.js";import{renderComp as t}from"./catalog-Bd4poqiu.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-CQkYJBqi.js";import"./taxonomy-DnJSeMAL.js";const m=u.Marker||{},d={title:"Components/Marker",tags:["autodocs"],parameters:{docs:{description:{component:`**지도 마커** — 지도 위에 놓는 핀 · 내 위치 · 지도 이름표예요(.km-pin · .km-me · .km-lab).

**쓰는 규칙**

- 핀은 숫자 또는 짧은 이름 · 고른 핀은 키컬러로 커져요(.on)
- 공공 · 대학 같은 종류는 핀 색으로 나눠요(.pub 검정 · .univ 회색)
- 내 위치는 흰 동그라미 안 키컬러 아이콘

### 시안에서 모은 같은 종류 · 4개

왼쪽 목록에서 하나씩 열어 '모양' 컨트롤로 변형을 봐요.

| 클래스 | 화면 묶음 | 쓰인 횟수 | 모양 | 원본 |
|---|---|---|---|---|
| \`.km-pin\` | 탐색 | 28 | 1 | \`64_flow.css\` |
| \`.km-lab\` | 탐색 | 4 | 1 | \`64_flow.css\` |
| \`.km-zoom\` | 탐색 | 4 | 1 | \`64_flow.css\` |
| \`.km-me\` | 탐색 | 2 | 1 | \`64_flow.css\` |`}}}},n=m.Default,o={name:".km-pin · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.km-pin` · web-prototype/styles/64_flow.css · 모양 1가지 · 28번 쓰임 · 화면 1곳: hallmapall"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. pub"}},options:[0]}},render:e=>t("km-pin",e.모양)},s={name:".km-lab · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.km-lab` · web-prototype/styles/64_flow.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: hallmap, hallmapall"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>t("km-lab",e.모양)},r={name:".km-zoom · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.km-zoom` · web-prototype/styles/64_flow.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: hallmap, hallmapall"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>t("km-zoom",e.모양)},a={name:".km-me · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.km-me` · web-prototype/styles/64_flow.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: hallmap"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>t("km-me",e.모양)},B=["Default","H_km_pin","H_km_lab","H_km_zoom","H_km_me"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"K.Default",...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: ".km-pin · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.km-pin\` · web-prototype/styles/64_flow.css · 모양 1가지 · 28번 쓰임 · 화면 1곳: hallmapall"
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
          "0": "1. pub"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("km-pin", a.모양)
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: ".km-lab · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.km-lab\` · web-prototype/styles/64_flow.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: hallmap, hallmapall"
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
  render: a => renderComp("km-lab", a.모양)
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".km-zoom · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.km-zoom\` · web-prototype/styles/64_flow.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: hallmap, hallmapall"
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
  render: a => renderComp("km-zoom", a.모양)
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: ".km-me · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.km-me\` · web-prototype/styles/64_flow.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: hallmap"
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
  render: a => renderComp("km-me", a.모양)
}`,...a.parameters?.docs?.source}}};export{n as Default,s as H_km_lab,a as H_km_me,o as H_km_pin,r as H_km_zoom,B as __namedExportsOrder,d as default};
