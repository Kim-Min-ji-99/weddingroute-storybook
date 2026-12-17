import{r as o}from"./catalog-BfFhsv9p.js";const t={title:"컴포넌트/내 정보/76 안내 데스크 · 웨딩 백과",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{component:"web-prototype/styles/76_desk.css · 안내 데스크 · 웨딩 백과 · 용어 사전(탐색 오른쪽 아래 버튼)"}}}},s={name:".hd-comppad",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/76_desk.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: desk, helpdesk"}}},render:e=>o("hd-comppad",e.모양)},n={name:".hd-disc",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/76_desk.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: wiki"}}},render:e=>o("hd-disc",e.모양)},r={name:".hd-fabpad",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/76_desk.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: explore"}}},render:e=>o("hd-fabpad",e.모양)},p=["C_hd_comppad","C_hd_disc","C_hd_fabpad"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: ".hd-comppad",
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
        story: "시안 web-prototype/styles/76_desk.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: desk, helpdesk"
      }
    }
  },
  render: a => renderComp("hd-comppad", a.모양)
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: ".hd-disc",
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
        story: "시안 web-prototype/styles/76_desk.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: wiki"
      }
    }
  },
  render: a => renderComp("hd-disc", a.모양)
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".hd-fabpad",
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
        story: "시안 web-prototype/styles/76_desk.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: explore"
      }
    }
  },
  render: a => renderComp("hd-fabpad", a.모양)
}`,...r.parameters?.docs?.source}}};export{s as C_hd_comppad,n as C_hd_disc,r as C_hd_fabpad,p as __namedExportsOrder,t as default};
