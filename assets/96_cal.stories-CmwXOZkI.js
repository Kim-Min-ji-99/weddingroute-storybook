import{r}from"./catalog-BfFhsv9p.js";const t={title:"컴포넌트/홈/96 할 일 달력",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{component:"web-prototype/styles/96_cal.css · 할 일 달력"}}}},e={name:".clc-day",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_cal.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: checklist"}}},render:n=>r("clc-day",n.모양)},s={name:".clc-next",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_cal.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: checklist"}}},render:n=>r("clc-next",n.모양)},o=["C_clc_day","C_clc_next"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: ".clc-day",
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
        story: "시안 web-prototype/styles/96_cal.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: checklist"
      }
    }
  },
  render: a => renderComp("clc-day", a.모양)
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: ".clc-next",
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
        story: "시안 web-prototype/styles/96_cal.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: checklist"
      }
    }
  },
  render: a => renderComp("clc-next", a.모양)
}`,...s.parameters?.docs?.source}}};export{e as C_clc_day,s as C_clc_next,o as __namedExportsOrder,t as default};
