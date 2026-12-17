import{r as n}from"./catalog-BfFhsv9p.js";const o={title:"컴포넌트/탐색/96 옛 웨딩 관리 (96_care2)",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{component:"web-prototype/styles/96_care2.css · 옛 웨딩 관리 · 시술 다시 짬(지금은 모듈 carepath)"}}}},e={name:".c2-pick",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. on",1:"2. 기본"}},options:[0,1]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_care2.css · 모양 2가지 · 12번 쓰임 · 화면 1곳: care"}}},render:s=>n("c2-pick",s.모양)},r={name:".c2-picks",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_care2.css · 모양 1가지 · 4번 쓰임 · 화면 1곳: care"}}},render:s=>n("c2-picks",s.모양)},a=["C_c2_pick","C_c2_picks"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: ".c2-pick",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. on",
          "1": "2. 기본"
        }
      },
      options: [0, 1]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/96_care2.css · 모양 2가지 · 12번 쓰임 · 화면 1곳: care"
      }
    }
  },
  render: a => renderComp("c2-pick", a.모양)
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".c2-picks",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본"
        }
      },
      options: [0]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/96_care2.css · 모양 1가지 · 4번 쓰임 · 화면 1곳: care"
      }
    }
  },
  render: a => renderComp("c2-picks", a.모양)
}`,...r.parameters?.docs?.source}}};export{e as C_c2_pick,r as C_c2_picks,a as __namedExportsOrder,o as default};
