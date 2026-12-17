import{r as o}from"./catalog-BfFhsv9p.js";const t={title:"컴포넌트/탐색/90 프로포즈 플랜 · 날짜 고르기",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{component:"web-prototype/styles/90_pdate.css · 프로포즈 플랜 · 날짜 고르기 · 선물 고른 것만"}}}},n={name:".pd-cal",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. lv-cal ob-cal",1:"2. aob-cal"}},options:[0,1]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/90_pdate.css · 모양 2가지 · 4번 쓰임 · 화면 2곳: afterob, loveday"}}},render:e=>o("pd-cal",e.모양)},s={name:".pd-cell",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/90_pdate.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: pplan"}}},render:e=>o("pd-cell",e.모양)},r={name:".pd-note",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/90_pdate.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: pplan"}}},render:e=>o("pd-note",e.모양)},p=["C_pd_cal","C_pd_cell","C_pd_note"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: ".pd-cal",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. lv-cal ob-cal",
          "1": "2. aob-cal"
        }
      },
      options: [0, 1]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/90_pdate.css · 모양 2가지 · 4번 쓰임 · 화면 2곳: afterob, loveday"
      }
    }
  },
  render: a => renderComp("pd-cal", a.모양)
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: ".pd-cell",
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
        story: "시안 web-prototype/styles/90_pdate.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: pplan"
      }
    }
  },
  render: a => renderComp("pd-cell", a.모양)
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".pd-note",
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
        story: "시안 web-prototype/styles/90_pdate.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: pplan"
      }
    }
  },
  render: a => renderComp("pd-note", a.모양)
}`,...r.parameters?.docs?.source}}};export{n as C_pd_cal,s as C_pd_cell,r as C_pd_note,p as __namedExportsOrder,t as default};
