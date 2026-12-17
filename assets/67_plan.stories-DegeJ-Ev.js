import{r as o}from"./catalog-BfFhsv9p.js";const t={title:"컴포넌트/내 정보/67 구독 · 프리미엄 플랜 결제 · 결제 내역",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{component:"web-prototype/styles/67_plan.css · 구독 · 프리미엄 플랜 결제 · 결제 내역"}}}},e={name:".pl-dd",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. pr-months",1:"2. 기본"}},options:[0,1]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/67_plan.css · 모양 2가지 · 18번 쓰임 · 화면 3곳: plan, plancheckout, planrefund"}}},render:s=>o("pl-dd",s.모양)},n={name:".pl-foot",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/67_plan.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: plan"}}},render:s=>o("pl-foot",s.모양)},p=["C_pl_dd","C_pl_foot"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: ".pl-dd",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. pr-months",
          "1": "2. 기본"
        }
      },
      options: [0, 1]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/67_plan.css · 모양 2가지 · 18번 쓰임 · 화면 3곳: plan, plancheckout, planrefund"
      }
    }
  },
  render: a => renderComp("pl-dd", a.모양)
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: ".pl-foot",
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
        story: "시안 web-prototype/styles/67_plan.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: plan"
      }
    }
  },
  render: a => renderComp("pl-foot", a.모양)
}`,...n.parameters?.docs?.source}}};export{e as C_pl_dd,n as C_pl_foot,p as __namedExportsOrder,t as default};
