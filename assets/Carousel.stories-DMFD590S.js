import"./curated-C7DoEm73.js";import{renderComp as r}from"./catalog-6hMZs7u2.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-YNRWRNiS.js";const i={title:"Components/Carousel",tags:["autodocs"],parameters:{docs:{description:{component:"**넘겨 보기** — 카드를 옆으로 넘겨 봐요(발표 슬라이드 · 스와이프 카드).\n\n**쓰는 규칙**\n\n- 점으로 몇 장째인지 보여 줘요\n\n### 시안에서 모은 같은 종류 · 7개\n\n왼쪽 목록에서 하나씩 열어 '모양' 컨트롤로 변형을 봐요.\n\n| 클래스 | 화면 묶음 | 쓰인 횟수 | 모양 | 원본 |\n|---|---|---|---|---|\n| `.hscroll` | 홈 | 20 | 2 | `base.css` |\n| `.ra-sl` | 탐색 | 10 | 2 | `97_ptland.css` |\n| `.ra-show` | 탐색 | 4 | 1 | `97_rapport.css` |\n| `.ra-deck` | 탐색 | 2 | 1 | `97_rapport.css` |\n| `.rq-sl` | 탐색 | 2 | 1 | `97_rapport2.css` |\n| `.pin2-deck` | 탐색 | 2 | 1 | `modules/progswipe.css` |\n| `.psw-ctl` | 탐색 | 2 | 1 | `modules/progswipe.css` |"}}}},s={name:"Default · .hscroll",parameters:{frame:"none",docs:{description:{story:"`.hscroll` · web-prototype/styles/base.css · 모양 2가지 · 20번 쓰임 · 화면 10곳: dresscompare, explore, home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. hk-row",1:"2. dm-cmp"}},options:[0,1]}},render:e=>r("hscroll",e.모양)},n={name:".ra-sl · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ra-sl` · web-prototype/styles/97_ptland.css · 모양 2가지 · 10번 쓰임 · 화면 4곳: rapportdeck, rapportres, rapportshow, rapportshowland"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. L-end",1:"2. L-cover"}},options:[0,1]}},render:e=>r("ra-sl",e.모양)},o={name:".ra-show · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ra-show` · web-prototype/styles/97_rapport.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: rapportshow, rapportshowland"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>r("ra-show",e.모양)},a={name:".ra-deck · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ra-deck` · web-prototype/styles/97_rapport.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: rapportdeck"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>r("ra-deck",e.모양)},t={name:".rq-sl · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.rq-sl` · web-prototype/styles/97_rapport2.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: rapportres"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>r("rq-sl",e.모양)},p={name:".pin2-deck · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pin2-deck` · web-prototype/modules/progswipe.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: progintro"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>r("pin2-deck",e.모양)},u={name:".psw-ctl · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.psw-ctl` · web-prototype/modules/progswipe.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: progswipe"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>r("psw-ctl",e.모양)},m=["Default","H_ra_sl","H_ra_show","H_ra_deck","H_rq_sl","H_pin2_deck","H_psw_ctl"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Default · .hscroll",
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hscroll\` · web-prototype/styles/base.css · 모양 2가지 · 20번 쓰임 · 화면 10곳: dresscompare, explore, home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner"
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
          "0": "1. hk-row",
          "1": "2. dm-cmp"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("hscroll", a.모양)
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: ".ra-sl · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ra-sl\` · web-prototype/styles/97_ptland.css · 모양 2가지 · 10번 쓰임 · 화면 4곳: rapportdeck, rapportres, rapportshow, rapportshowland"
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
          "0": "1. L-end",
          "1": "2. L-cover"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("ra-sl", a.모양)
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: ".ra-show · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ra-show\` · web-prototype/styles/97_rapport.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: rapportshow, rapportshowland"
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
  render: a => renderComp("ra-show", a.모양)
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: ".ra-deck · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ra-deck\` · web-prototype/styles/97_rapport.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: rapportdeck"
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
  render: a => renderComp("ra-deck", a.모양)
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: ".rq-sl · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.rq-sl\` · web-prototype/styles/97_rapport2.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: rapportres"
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
  render: a => renderComp("rq-sl", a.모양)
}`,...t.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: ".pin2-deck · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pin2-deck\` · web-prototype/modules/progswipe.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: progintro"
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
  render: a => renderComp("pin2-deck", a.모양)
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: ".psw-ctl · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.psw-ctl\` · web-prototype/modules/progswipe.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: progswipe"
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
  render: a => renderComp("psw-ctl", a.모양)
}`,...u.parameters?.docs?.source}}};export{s as Default,p as H_pin2_deck,u as H_psw_ctl,a as H_ra_deck,o as H_ra_show,n as H_ra_sl,t as H_rq_sl,m as __namedExportsOrder,i as default};
