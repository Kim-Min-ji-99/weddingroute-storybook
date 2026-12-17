import{r as t}from"./catalog-BfFhsv9p.js";const p={title:"컴포넌트/시작/97 예산 기준 · 총예산에 넣을 것",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{component:"web-prototype/styles/97_obscope.css · 예산 기준 · 총예산에 넣을 것"}}}},s={name:".obs-pre",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/97_obscope.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: onboardscope"}}},render:e=>t("obs-pre",e.모양)},o={name:".obs-row",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본",1:"2. on"}},options:[0,1]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/97_obscope.css · 모양 2가지 · 21번 쓰임 · 화면 2곳: onboardscope, budgetplan"}}},render:e=>t("obs-row",e.모양)},n={name:".obs-sum",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/97_obscope.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: budgetplan"}}},render:e=>t("obs-sum",e.모양)},r={name:".obs-tg",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. on"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/97_obscope.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: onboardscope"}}},render:e=>t("obs-tg",e.모양)},u=["C_obs_pre","C_obs_row","C_obs_sum","C_obs_tg"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: ".obs-pre",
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
        story: "시안 web-prototype/styles/97_obscope.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: onboardscope"
      }
    }
  },
  render: a => renderComp("obs-pre", a.모양)
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: ".obs-row",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본",
          "1": "2. on"
        }
      },
      options: [0, 1]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/97_obscope.css · 모양 2가지 · 21번 쓰임 · 화면 2곳: onboardscope, budgetplan"
      }
    }
  },
  render: a => renderComp("obs-row", a.모양)
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: ".obs-sum",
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
        story: "시안 web-prototype/styles/97_obscope.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: budgetplan"
      }
    }
  },
  render: a => renderComp("obs-sum", a.모양)
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".obs-tg",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. on"
        }
      },
      options: [0]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/97_obscope.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: onboardscope"
      }
    }
  },
  render: a => renderComp("obs-tg", a.모양)
}`,...r.parameters?.docs?.source}}};export{s as C_obs_pre,o as C_obs_row,n as C_obs_sum,r as C_obs_tg,u as __namedExportsOrder,p as default};
