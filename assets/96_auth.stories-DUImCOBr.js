import{r as o}from"./catalog-BfFhsv9p.js";const u={title:"컴포넌트/시작/96 로그인(카카오 · Apple) · 이름 연동",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{component:"web-prototype/styles/96_auth.css · 로그인(카카오 · Apple) · 이름 연동 · 계정"}}}},n={name:".au-hero",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_auth.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: login"}}},render:e=>o("au-hero",e.모양)},s={name:".au-wrap",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_auth.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: login"}}},render:e=>o("au-wrap",e.모양)},r={name:".nm-card",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. b",1:"2. g"}},options:[0,1]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_auth.css · 모양 2가지 · 4번 쓰임 · 화면 1곳: names"}}},render:e=>o("nm-card",e.모양)},a={name:".nm-names",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_auth.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: names"}}},render:e=>o("nm-names",e.모양)},p=["C_au_hero","C_au_wrap","C_nm_card","C_nm_names"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: ".au-hero",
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
        story: "시안 web-prototype/styles/96_auth.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: login"
      }
    }
  },
  render: a => renderComp("au-hero", a.모양)
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: ".au-wrap",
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
        story: "시안 web-prototype/styles/96_auth.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: login"
      }
    }
  },
  render: a => renderComp("au-wrap", a.모양)
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".nm-card",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. b",
          "1": "2. g"
        }
      },
      options: [0, 1]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/96_auth.css · 모양 2가지 · 4번 쓰임 · 화면 1곳: names"
      }
    }
  },
  render: a => renderComp("nm-card", a.모양)
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: ".nm-names",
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
        story: "시안 web-prototype/styles/96_auth.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: names"
      }
    }
  },
  render: a => renderComp("nm-names", a.모양)
}`,...a.parameters?.docs?.source}}};export{n as C_au_hero,s as C_au_wrap,r as C_nm_card,a as C_nm_names,p as __namedExportsOrder,u as default};
