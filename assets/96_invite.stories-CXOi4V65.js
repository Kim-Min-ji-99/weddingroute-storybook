import{r}from"./catalog-BfFhsv9p.js";const o={title:"컴포넌트/그 밖/96 상대 초대 · 카카오톡으로 보내기",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{component:"web-prototype/styles/96_invite.css · 상대 초대 · 카카오톡으로 보내기 · 초대받은 사람 결제"}}}},e={name:".iv-alt",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본 · 시트"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_invite.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: partner"}}},render:s=>r("iv-alt",s.모양)},n={name:".iv-join",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_invite.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: joinplan"}}},render:s=>r("iv-join",s.모양)},a=["C_iv_alt","C_iv_join"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: ".iv-alt",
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
        story: "시안 web-prototype/styles/96_invite.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: partner"
      }
    }
  },
  render: a => renderComp("iv-alt", a.모양)
}`,...e.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: ".iv-join",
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
        story: "시안 web-prototype/styles/96_invite.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: joinplan"
      }
    }
  },
  render: a => renderComp("iv-join", a.모양)
}`,...n.parameters?.docs?.source}}};export{e as C_iv_alt,n as C_iv_join,a as __namedExportsOrder,o as default};
