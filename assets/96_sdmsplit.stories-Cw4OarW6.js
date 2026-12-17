import{r as n}from"./catalog-BfFhsv9p.js";const o={title:"컴포넌트/탐색/96 스드메 나누기 · 메이크업 · 헤어 · 스튜디오",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{component:"web-prototype/styles/96_sdmsplit.css · 스드메 나누기 · 메이크업 · 헤어 · 스튜디오"}}}},e={name:".bk-k2",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_sdmsplit.css · 모양 1가지 · 10번 쓰임 · 화면 2곳: meetinvite, tuxedo"}}},render:t=>n("bk-k2",t.모양)},s={name:".bk-step",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_sdmsplit.css · 모양 1가지 · 6번 쓰임 · 화면 3곳: hairstyle, makeup, tuxedo"}}},render:t=>n("bk-step",t.모양)},p=["C_bk_k2","C_bk_step"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: ".bk-k2",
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
        story: "시안 web-prototype/styles/96_sdmsplit.css · 모양 1가지 · 10번 쓰임 · 화면 2곳: meetinvite, tuxedo"
      }
    }
  },
  render: a => renderComp("bk-k2", a.모양)
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: ".bk-step",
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
        story: "시안 web-prototype/styles/96_sdmsplit.css · 모양 1가지 · 6번 쓰임 · 화면 3곳: hairstyle, makeup, tuxedo"
      }
    }
  },
  render: a => renderComp("bk-step", a.모양)
}`,...s.parameters?.docs?.source}}};export{e as C_bk_k2,s as C_bk_step,p as __namedExportsOrder,o as default};
