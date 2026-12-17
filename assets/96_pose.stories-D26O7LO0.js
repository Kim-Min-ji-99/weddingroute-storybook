import{r as t}from"./catalog-BfFhsv9p.js";const r={title:"컴포넌트/탐색/96 사진 · 포즈 아카이브 · 촬영 브리프",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{component:"web-prototype/styles/96_pose.css · 사진 · 포즈 아카이브 · 촬영 브리프"}}}},e={name:".pz-opt",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본",1:"2. bk-img"}},options:[0,1]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_pose.css · 모양 2가지 · 54번 쓰임 · 화면 3곳: hairstyle, makeup, photog"}}},render:o=>t("pz-opt",o.모양)},s={name:".pz-opts",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본",1:"2. bk-opts"}},options:[0,1]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_pose.css · 모양 2가지 · 8번 쓰임 · 화면 3곳: hairstyle, makeup, photog"}}},render:o=>t("pz-opts",o.모양)},n=["C_pz_opt","C_pz_opts"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: ".pz-opt",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본",
          "1": "2. bk-img"
        }
      },
      options: [0, 1]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/96_pose.css · 모양 2가지 · 54번 쓰임 · 화면 3곳: hairstyle, makeup, photog"
      }
    }
  },
  render: a => renderComp("pz-opt", a.모양)
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: ".pz-opts",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본",
          "1": "2. bk-opts"
        }
      },
      options: [0, 1]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/96_pose.css · 모양 2가지 · 8번 쓰임 · 화면 3곳: hairstyle, makeup, photog"
      }
    }
  },
  render: a => renderComp("pz-opts", a.모양)
}`,...s.parameters?.docs?.source}}};export{e as C_pz_opt,s as C_pz_opts,n as __namedExportsOrder,r as default};
