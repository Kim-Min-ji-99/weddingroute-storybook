import{r as n}from"./catalog-BfFhsv9p.js";const d={title:"Components/Timeline",tags:["autodocs"],parameters:{docs:{description:{component:`**시간표** — 당일 시간표 · 순서를 세로 줄로 보여 줘요.

**쓰는 규칙**

- 분 단위 · 지금 할 것만 키컬러

### 시안에서 모은 같은 종류 · 8개

왼쪽 목록에서 하나씩 열어 '모양' 컨트롤로 변형을 봐요.

| 클래스 | 화면 묶음 | 쓰인 횟수 | 모양 | 원본 |
|---|---|---|---|---|
| \`.mfl-tl3\` | 탐색 | 6 | 2 | 96_mfexport3.css |
| \`.dp-tl\` | 탐색 | 2 | 1 | 63_start_plan.css |
| \`.pp-path\` | 홈 | 2 | 1 | 71_tasks.css |
| \`.dt2-tl\` | 탐색 | 2 | 1 | 96_diet.css |
| \`.pd-tl\` | 탐색 | 2 | 1 | 96_pdetail.css |
| \`.pin2-tl\` | 탐색 | 2 | 1 | modules/progswipe.css |
| \`.psw-tl\` | 탐색 | 2 | 1 | modules/progswipe.css |
| \`.dc-seq\` | 결정함 | 1 | 1 | 30_decide.css |`}}}},s={name:"Default · .mfl-tl3",parameters:{frame:"none",docs:{description:{story:"`.mfl-tl3` · web-prototype/styles/96_mfexport3.css · 모양 2가지 · 6번 쓰임 · 화면 3곳: mfexport, webmeet, mfleaflet"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. sm"}},options:[0,1]}},render:e=>n("mfl-tl3",e.모양)},t={name:".dp-tl · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.dp-tl` · web-prototype/styles/63_start_plan.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: dayplan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("dp-tl",e.모양)},r={name:".pp-path · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pp-path` · web-prototype/styles/71_tasks.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: psecretpartner"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("pp-path",e.모양)},o={name:".dt2-tl · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.dt2-tl` · web-prototype/styles/96_diet.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: diet"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("dt2-tl",e.모양)},u={name:".pd-tl · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pd-tl` · web-prototype/styles/96_pdetail.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: pdetail"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("pd-tl",e.모양)},p={name:".pin2-tl · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pin2-tl` · web-prototype/modules/progswipe.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: progintro"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("pin2-tl",e.모양)},a={name:".psw-tl · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.psw-tl` · web-prototype/modules/progswipe.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: progswipe"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("psw-tl",e.모양)},C={name:".dc-seq · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.dc-seq` · web-prototype/styles/30_decide.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: decide"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("dc-seq",e.모양)},l=["Default","H_dp_tl","H_pp_path","H_dt2_tl","H_pd_tl","H_pin2_tl","H_psw_tl","H_dc_seq"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Default · .mfl-tl3",
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.mfl-tl3\` · web-prototype/styles/96_mfexport3.css · 모양 2가지 · 6번 쓰임 · 화면 3곳: mfexport, webmeet, mfleaflet"
      }
    }
  },
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      description: '시안에서 본 모양(변형)',
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본",
          "1": "2. sm"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("mfl-tl3", a.모양)
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: ".dp-tl · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.dp-tl\` · web-prototype/styles/63_start_plan.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: dayplan"
      }
    }
  },
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      description: '시안에서 본 모양(변형)',
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("dp-tl", a.모양)
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".pp-path · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pp-path\` · web-prototype/styles/71_tasks.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: psecretpartner"
      }
    }
  },
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      description: '시안에서 본 모양(변형)',
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("pp-path", a.모양)
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: ".dt2-tl · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.dt2-tl\` · web-prototype/styles/96_diet.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: diet"
      }
    }
  },
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      description: '시안에서 본 모양(변형)',
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("dt2-tl", a.모양)
}`,...o.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: ".pd-tl · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pd-tl\` · web-prototype/styles/96_pdetail.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: pdetail"
      }
    }
  },
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      description: '시안에서 본 모양(변형)',
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("pd-tl", a.모양)
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: ".pin2-tl · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pin2-tl\` · web-prototype/modules/progswipe.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: progintro"
      }
    }
  },
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      description: '시안에서 본 모양(변형)',
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("pin2-tl", a.모양)
}`,...p.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: ".psw-tl · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.psw-tl\` · web-prototype/modules/progswipe.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: progswipe"
      }
    }
  },
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      description: '시안에서 본 모양(변형)',
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("psw-tl", a.모양)
}`,...a.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: ".dc-seq · 결정함",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.dc-seq\` · web-prototype/styles/30_decide.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: decide"
      }
    }
  },
  args: {
    모양: 0
  },
  argTypes: {
    모양: {
      description: '시안에서 본 모양(변형)',
      control: {
        type: 'select',
        labels: {
          "0": "1. 기본"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("dc-seq", a.모양)
}`,...C.parameters?.docs?.source}}};export{s as Default,C as H_dc_seq,t as H_dp_tl,o as H_dt2_tl,u as H_pd_tl,p as H_pin2_tl,r as H_pp_path,a as H_psw_tl,l as __namedExportsOrder,d as default};
