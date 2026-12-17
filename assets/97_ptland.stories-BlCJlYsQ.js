import{r as n}from"./catalog-BfFhsv9p.js";const o={title:"컴포넌트/탐색/97 계획 PT 발표 모드 · 가로 보기",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{component:"web-prototype/styles/97_ptland.css · 계획 PT 발표 모드 · 가로 보기"}}}},r={name:".ra-land",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/97_ptland.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: rapportshow, rapportshowland"}}},render:s=>n("ra-land",s.모양)},e={name:".ra-sl",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. L-end",1:"2. L-cover"}},options:[0,1]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/97_ptland.css · 모양 2가지 · 10번 쓰임 · 화면 4곳: rapportdeck, rapportres, rapportshow, rapportshowland"}}},render:s=>n("ra-sl",s.모양)},t=["C_ra_land","C_ra_sl"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".ra-land",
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
        story: "시안 web-prototype/styles/97_ptland.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: rapportshow, rapportshowland"
      }
    }
  },
  render: a => renderComp("ra-land", a.모양)
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: ".ra-sl",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. L-end",
          "1": "2. L-cover"
        }
      },
      options: [0, 1]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/97_ptland.css · 모양 2가지 · 10번 쓰임 · 화면 4곳: rapportdeck, rapportres, rapportshow, rapportshowland"
      }
    }
  },
  render: a => renderComp("ra-sl", a.모양)
}`,...e.parameters?.docs?.source}}};export{r as C_ra_land,e as C_ra_sl,t as __namedExportsOrder,o as default};
