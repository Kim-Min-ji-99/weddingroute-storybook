import{r as t}from"./catalog-BfFhsv9p.js";const r={title:"컴포넌트/탐색/97 예물 · 예단 세부 정하기",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{component:"web-prototype/styles/97_giftplan.css · 예물 · 예단 세부 정하기"}}}},e={name:".gp-o",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/97_giftplan.css · 모양 1가지 · 96번 쓰임 · 화면 2곳: giftplan, giftplan0"}}},render:s=>t("gp-o",s.모양)},n={name:".gp-opts",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/97_giftplan.css · 모양 1가지 · 24번 쓰임 · 화면 2곳: giftplan, giftplan0"}}},render:s=>t("gp-opts",s.모양)},p=["C_gp_o","C_gp_opts"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: ".gp-o",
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
        story: "시안 web-prototype/styles/97_giftplan.css · 모양 1가지 · 96번 쓰임 · 화면 2곳: giftplan, giftplan0"
      }
    }
  },
  render: a => renderComp("gp-o", a.모양)
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: ".gp-opts",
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
        story: "시안 web-prototype/styles/97_giftplan.css · 모양 1가지 · 24번 쓰임 · 화면 2곳: giftplan, giftplan0"
      }
    }
  },
  render: a => renderComp("gp-opts", a.모양)
}`,...n.parameters?.docs?.source}}};export{e as C_gp_o,n as C_gp_opts,p as __namedExportsOrder,r as default};
