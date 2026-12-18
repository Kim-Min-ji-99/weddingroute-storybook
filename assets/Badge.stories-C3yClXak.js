import{C as _}from"./curated-DxOKpA-j.js";import{renderComp as s}from"./catalog-CzrxBaj3.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-D8fWMsuw.js";const n=_.Badge||{},T={title:"Components/Badge",tags:["autodocs"],parameters:{docs:{description:{component:"**배지** — 누르지 않는 짧은 표시예요 · 알약 모양 하나 · 크기 S · M · 톤 × 채움 7가지 · 종류 Status · Tag · Count · Dot(styles/99zzz_badge.css · .badge).\n\n**쓰는 규칙**\n\n- 누르는 것(플랜 알약 · 링크 · 토글)은 배지가 아니에요 → Button · Chip\n- 상태 색은 고정: 진행 전 neutral-soft · 진행 중 primary-soft · 완료 neutral-outline · 밀림 inverse\n- 아이콘은 선 아이콘 하나 · 글자 앞(ic-start) 또는 뒤(ic-end)\n- 사진 · 그림 위에는 overlay\n\n### 시안에서 모은 같은 종류 · 10개\n\n왼쪽 목록에서 하나씩 열어 '모양' 컨트롤로 변형을 봐요.\n\n| 클래스 | 화면 묶음 | 쓰인 횟수 | 모양 | 원본 |\n|---|---|---|---|---|\n| `.mini-st` | 탐색 | 42 | 1 | `63_start_plan.css` |\n| `.lf-tag` | 그 밖 | 24 | 2 | `modules/future.css` |\n| `.ex-rec` | 탐색 | 13 | 2 | `20_explore.css` |\n| `.dp-gap` | 탐색 | 4 | 1 | `63_start_plan.css` |\n| `.me-tag` | 내 정보 | 2 | 1 | `50_me.css` |\n| `.ex-hero-tag` | 탐색 | 2 | 1 | `68_explore2.css` |\n| `.fm-xst` | 탐색 | 2 | 1 | `96_family2.css` |\n| `.pc-tag` | 홈 | 2 | 1 | `96_pace.css` |\n| `.pin2-pin` | 탐색 | 2 | 1 | `modules/progswipe.css` |\n| `.dc-seq` | 결정함 | 1 | 1 | `30_decide.css` |"}}}},r=n.Default,o=n.Tones,t=n.Status,a=n.Tag,u=n.Count,p=n.Dot,c=n.Icon,C={name:".mini-st · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.mini-st` · web-prototype/styles/63_start_plan.css · 모양 1가지 · 42번 쓰임 · 화면 3곳: duefirst, duelater, explore"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. s-todo"}},options:[0]}},render:e=>s("mini-st",e.모양)},d={name:".lf-tag · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.lf-tag` · web-prototype/modules/future.css · 모양 2가지 · 24번 쓰임 · 화면 2곳: econtoday, yearplan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. key",1:"2. 기본"}},options:[0,1]}},render:e=>s("lf-tag",e.모양)},i={name:".ex-rec · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ex-rec` · web-prototype/styles/20_explore.css · 모양 2가지 · 13번 쓰임 · 화면 2곳: bqgallery, bouquet"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. ai"}},options:[0,1]}},render:e=>s("ex-rec",e.모양)},m={name:".dp-gap · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.dp-gap` · web-prototype/styles/63_start_plan.css · 모양 1가지 · 4번 쓰임 · 화면 1곳: dayplan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("dp-gap",e.모양)},l={name:".me-tag · 내 정보",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.me-tag` · web-prototype/styles/50_me.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: policy"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("me-tag",e.모양)},B={name:".ex-hero-tag · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ex-hero-tag` · web-prototype/styles/68_explore2.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: exedit"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("ex-hero-tag",e.모양)},A={name:".fm-xst · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.fm-xst` · web-prototype/styles/96_family2.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: familymap"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("fm-xst",e.모양)},g={name:".pc-tag · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pc-tag` · web-prototype/styles/96_pace.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: report"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. steady"}},options:[0]}},render:e=>s("pc-tag",e.모양)},y={name:".pin2-pin · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pin2-pin` · web-prototype/modules/progswipe.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: progintro"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("pin2-pin",e.모양)},x={name:".dc-seq · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.dc-seq` · web-prototype/styles/30_decide.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: decide"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("dc-seq",e.모양)},w=["Default","Tones","Status","Tag","Count","Dot","Icon","H_mini_st","H_lf_tag","H_ex_rec","H_dp_gap","H_me_tag","H_ex_hero_tag","H_fm_xst","H_pc_tag","H_pin2_pin","H_dc_seq"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"K.Default",...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"K.Tones",...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"K.Status",...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"K.Tag",...a.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"K.Count",...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"K.Dot",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"K.Icon",...c.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: ".mini-st · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.mini-st\` · web-prototype/styles/63_start_plan.css · 모양 1가지 · 42번 쓰임 · 화면 3곳: duefirst, duelater, explore"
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
          "0": "1. s-todo"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("mini-st", a.모양)
}`,...C.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: ".lf-tag · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.lf-tag\` · web-prototype/modules/future.css · 모양 2가지 · 24번 쓰임 · 화면 2곳: econtoday, yearplan"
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
          "0": "1. key",
          "1": "2. 기본"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("lf-tag", a.모양)
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: ".ex-rec · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ex-rec\` · web-prototype/styles/20_explore.css · 모양 2가지 · 13번 쓰임 · 화면 2곳: bqgallery, bouquet"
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
          "1": "2. ai"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("ex-rec", a.모양)
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: ".dp-gap · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.dp-gap\` · web-prototype/styles/63_start_plan.css · 모양 1가지 · 4번 쓰임 · 화면 1곳: dayplan"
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
  render: a => renderComp("dp-gap", a.모양)
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: ".me-tag · 내 정보",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.me-tag\` · web-prototype/styles/50_me.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: policy"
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
  render: a => renderComp("me-tag", a.모양)
}`,...l.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: ".ex-hero-tag · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ex-hero-tag\` · web-prototype/styles/68_explore2.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: exedit"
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
  render: a => renderComp("ex-hero-tag", a.모양)
}`,...B.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: ".fm-xst · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.fm-xst\` · web-prototype/styles/96_family2.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: familymap"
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
  render: a => renderComp("fm-xst", a.모양)
}`,...A.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: ".pc-tag · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pc-tag\` · web-prototype/styles/96_pace.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: report"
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
          "0": "1. steady"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("pc-tag", a.모양)
}`,...g.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: ".pin2-pin · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pin2-pin\` · web-prototype/modules/progswipe.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: progintro"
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
  render: a => renderComp("pin2-pin", a.모양)
}`,...y.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}};export{u as Count,r as Default,p as Dot,x as H_dc_seq,m as H_dp_gap,B as H_ex_hero_tag,i as H_ex_rec,A as H_fm_xst,d as H_lf_tag,l as H_me_tag,C as H_mini_st,g as H_pc_tag,y as H_pin2_pin,c as Icon,t as Status,a as Tag,o as Tones,w as __namedExportsOrder,T as default};
