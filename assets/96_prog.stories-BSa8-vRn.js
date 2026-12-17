import{r as p}from"./catalog-BfFhsv9p.js";const a={title:"컴포넌트/시작/96 어디까지 했어요 · 설문 → 탐색 정렬",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{component:"web-prototype/styles/96_prog.css · 어디까지 했어요 · 설문 → 탐색 정렬"}}}},e={name:".pr-grp",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. now",1:"2. 기본"}},options:[0,1]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_prog.css · 모양 2가지 · 10번 쓰임 · 화면 1곳: prog"}}},render:r=>p("pr-grp",r.모양)},s={name:".pr-row",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_prog.css · 모양 1가지 · 24번 쓰임 · 화면 1곳: prog"}}},render:r=>p("pr-row",r.모양)},n={name:".pr-seg",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_prog.css · 모양 1가지 · 24번 쓰임 · 화면 1곳: prog"}}},render:r=>p("pr-seg",r.모양)},o={name:".pr-strip",args:{모양:0},argTypes:{모양:{control:{type:"select",labels:{0:"1. ask"}},options:[0]}},parameters:{docs:{description:{story:"시안 web-prototype/styles/96_prog.css · 모양 1가지 · 6번 쓰임 · 화면 3곳: duefirst, duelater, explore"}}},render:r=>p("pr-strip",r.모양)},u=["C_pr_grp","C_pr_row","C_pr_seg","C_pr_strip"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: ".pr-grp",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. now",
          "1": "2. 기본"
        }
      },
      options: [0, 1]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/96_prog.css · 모양 2가지 · 10번 쓰임 · 화면 1곳: prog"
      }
    }
  },
  render: a => renderComp("pr-grp", a.모양)
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: ".pr-row",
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
        story: "시안 web-prototype/styles/96_prog.css · 모양 1가지 · 24번 쓰임 · 화면 1곳: prog"
      }
    }
  },
  render: a => renderComp("pr-row", a.모양)
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: ".pr-seg",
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
        story: "시안 web-prototype/styles/96_prog.css · 모양 1가지 · 24번 쓰임 · 화면 1곳: prog"
      }
    }
  },
  render: a => renderComp("pr-seg", a.모양)
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: ".pr-strip",
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      control: {
        type: 'select',
        labels: {
          "0": "1. ask"
        }
      },
      options: [0]
    }
  },
  parameters: {
    docs: {
      description: {
        story: "시안 web-prototype/styles/96_prog.css · 모양 1가지 · 6번 쓰임 · 화면 3곳: duefirst, duelater, explore"
      }
    }
  },
  render: a => renderComp("pr-strip", a.모양)
}`,...o.parameters?.docs?.source}}};export{e as C_pr_grp,s as C_pr_row,n as C_pr_seg,o as C_pr_strip,u as __namedExportsOrder,a as default};
