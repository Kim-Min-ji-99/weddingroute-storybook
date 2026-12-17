import{r as a}from"./catalog-BfFhsv9p.js";const o={title:"컴포넌트/탐색/96 청모 데이 · 당일 한 장 · 잠금화면 리마인드",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{component:"web-prototype/styles/96_cmday.css · 청모 데이 · 당일 한 장 · 잠금화면 리마인드"}}}},r={name:".cmd-art",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. cmd-3d"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_cmday.css · 모양 1가지 · 3번 쓰임 · 화면 2곳: cmday, widgets"}}},render:e=>a("cmd-art",e.모양)},s={name:".cmd-card",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. lock sample",1:"2. lock"}},options:[0,1]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_cmday.css · 모양 2가지 · 3번 쓰임 · 화면 2곳: cmday, widgets"}}},render:e=>a("cmd-card",e.모양)},n={name:".cmd-paper",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_cmday.css · 모양 1가지 · 4번 쓰임 · 화면 3곳: cheongmo, cmday, cmresult"}}},render:e=>a("cmd-paper",e.모양)},t=["C_cmd_art","C_cmd_card","C_cmd_paper"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".cmd-art",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. cmd-3d"
        }
      },
      options: [0]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/96_cmday.css · 모양 1가지 · 3번 쓰임 · 화면 2곳: cmday, widgets"
      }
    }
  },
  render: a => renderComp("cmd-art", a.모양)
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: ".cmd-card",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. lock sample",
          "1": "2. lock"
        }
      },
      options: [0, 1]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/96_cmday.css · 모양 2가지 · 3번 쓰임 · 화면 2곳: cmday, widgets"
      }
    }
  },
  render: a => renderComp("cmd-card", a.모양)
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: ".cmd-paper",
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
        story: "시안 web-prototype/styles/96_cmday.css · 모양 1가지 · 4번 쓰임 · 화면 3곳: cheongmo, cmday, cmresult"
      }
    }
  },
  render: a => renderComp("cmd-paper", a.모양)
}`,...n.parameters?.docs?.source}}};export{r as C_cmd_art,s as C_cmd_card,n as C_cmd_paper,t as __namedExportsOrder,o as default};
