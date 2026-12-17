import{r as t}from"./catalog-BfFhsv9p.js";const o={title:"컴포넌트/탐색/97 식장 연락 · 투어 일정 · 할 일 연동",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{component:"web-prototype/styles/97_hallcall.css · 식장 연락 · 투어 일정 · 할 일 연동"}}}},r={name:".hc-after",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본 · 시트"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/97_hallcall.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: mycrew"}}},render:e=>t("hc-after",e.모양)},s={name:".hc-ask",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본 · 시트"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/97_hallcall.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: mycrew"}}},render:e=>t("hc-ask",e.모양)},n={name:".hc-txt",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본 · 시트"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/97_hallcall.css · 모양 1가지 · 2번 쓰임 · 화면 2곳: mycrew, wmperf"}}},render:e=>t("hc-txt",e.모양)},c=["C_hc_after","C_hc_ask","C_hc_txt"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".hc-after",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본 · 시트"
        }
      },
      options: [0]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/97_hallcall.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: mycrew"
      }
    }
  },
  render: a => renderComp("hc-after", a.모양)
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: ".hc-ask",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본 · 시트"
        }
      },
      options: [0]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/97_hallcall.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: mycrew"
      }
    }
  },
  render: a => renderComp("hc-ask", a.모양)
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: ".hc-txt",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본 · 시트"
        }
      },
      options: [0]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/97_hallcall.css · 모양 1가지 · 2번 쓰임 · 화면 2곳: mycrew, wmperf"
      }
    }
  },
  render: a => renderComp("hc-txt", a.모양)
}`,...n.parameters?.docs?.source}}};export{r as C_hc_after,s as C_hc_ask,n as C_hc_txt,c as __namedExportsOrder,o as default};
