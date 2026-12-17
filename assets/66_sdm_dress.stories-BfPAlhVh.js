import{r as t}from"./catalog-BfFhsv9p.js";const u={title:"컴포넌트/탐색/66 스드메 · 드레스 분석 결과",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{component:"web-prototype/styles/66_sdm_dress.css · 스드메 · 드레스 분석 결과 · 드레스 샵 투어 리스트"}}}},s={name:".drl-row",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본",1:"2. done"}},options:[0,1]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/66_sdm_dress.css · 모양 2가지 · 3번 쓰임 · 화면 1곳: drtourlist"}}},render:e=>t("drl-row",e.모양)},r={name:".sd-ck",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/66_sdm_dress.css · 모양 1가지 · 18번 쓰임 · 화면 2곳: rapportres, wedeventone"}}},render:e=>t("sd-ck",e.모양)},n={name:".wv-bar",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/66_sdm_dress.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webvote"}}},render:e=>t("wv-bar",e.모양)},o={name:".wv-mini",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/66_sdm_dress.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: webvote"}}},render:e=>t("wv-mini",e.모양)},p=["C_drl_row","C_sd_ck","C_wv_bar","C_wv_mini"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: ".drl-row",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본",
          "1": "2. done"
        }
      },
      options: [0, 1]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/66_sdm_dress.css · 모양 2가지 · 3번 쓰임 · 화면 1곳: drtourlist"
      }
    }
  },
  render: a => renderComp("drl-row", a.모양)
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".sd-ck",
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
        story: "시안 web-prototype/styles/66_sdm_dress.css · 모양 1가지 · 18번 쓰임 · 화면 2곳: rapportres, wedeventone"
      }
    }
  },
  render: a => renderComp("sd-ck", a.모양)
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: ".wv-bar",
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
        story: "시안 web-prototype/styles/66_sdm_dress.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webvote"
      }
    }
  },
  render: a => renderComp("wv-bar", a.모양)
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: ".wv-mini",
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
        story: "시안 web-prototype/styles/66_sdm_dress.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: webvote"
      }
    }
  },
  render: a => renderComp("wv-mini", a.모양)
}`,...o.parameters?.docs?.source}}};export{s as C_drl_row,r as C_sd_ck,n as C_wv_bar,o as C_wv_mini,p as __namedExportsOrder,u as default};
