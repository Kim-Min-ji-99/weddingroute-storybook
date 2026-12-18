import{C as w}from"./curated-DcMRQNMj.js";import{renderComp as s}from"./catalog-BcNl72Nj.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-CkWJIB4H.js";import"./taxonomy-PEG_myjs.js";const F=w.SegmentedControl||{},v={title:"Components/SegmentedControl",tags:["autodocs"],parameters:{docs:{description:{component:"**세그먼트** — 같은 화면 안에서 보기를 바꿔요(전체 · 식장 · 스드메 …). 모드 · 탭 · 켜고 끄기도 여기에 넣었어요.\n\n**쓰는 규칙**\n\n- 고른 것은 검정 · 나머지는 옅은 면\n- 옆으로 넘치면 가로로 밀어요\n\n### 시안에서 모은 같은 종류 · 20개\n\n왼쪽 목록에서 하나씩 열어 '모양' 컨트롤로 변형을 봐요.\n\n| 클래스 | 화면 묶음 | 쓰인 횟수 | 모양 | 원본 |\n|---|---|---|---|---|\n| `.pr-seg` | 시작 | 24 | 1 | `96_prog.css` |\n| `.seg` | 탐색 | 22 | 6 | `base.css` |\n| `.st-mode` | 탐색 | 14 | 2 | `00_start.css` |\n| `.me-sw` | 내 정보 | 8 | 2 | `50_me.css` |\n| `.dc-mode` | 결정함 | 6 | 2 | `30_decide.css` |\n| `.cm-seg` | 탐색 | 6 | 1 | `40_shared.css` |\n| `.cm2-mode` | 홈 | 6 | 1 | `74_cheongmo.css` |\n| `.cx-tabs` | 탐색 | 6 | 1 | `modules/carepath.css` |\n| `.nd-toggle` | 그 밖 | 4 | 2 | `84_nudge.css` |\n| `.wm-seg` | 탐색 | 4 | 2 | `96_webmeet.css` |\n| `.ex-tplbar` | 탐색 | 2 | 1 | `20_explore.css` |\n| `.dc-modes` | 결정함 | 2 | 1 | `30_decide.css` |\n| `.me-modes` | 내 정보 | 2 | 1 | `50_me.css` |\n| `.cm2-modebar` | 탐색 | 2 | 1 | `74_cheongmo.css` |\n| `.cm2-modes` | 홈 | 2 | 1 | `74_cheongmo.css` |\n| `.pv-seg` | 탐색 | 2 | 1 | `81_halltype.css` |\n| `.pc-seg` | 내 정보 | 2 | 1 | `88_plancompare.css` |\n| `.pc-toggle` | 내 정보 | 2 | 1 | `88_plancompare.css` |\n| `.fg-modes` | 탐색 | 2 | 1 | `96_farguests.css` |\n| `.fu-sw` | 그 밖 | 2 | 1 | `modules/future.css` |"}}}},n=F.Default,o=F.WithIcon,r={name:".pr-seg · 시작",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pr-seg` · web-prototype/styles/96_prog.css · 모양 1가지 · 24번 쓰임 · 화면 1곳: prog"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("pr-seg",e.모양)},t={name:".seg · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.seg` · web-prototype/styles/base.css · 모양 6가지 · 22번 쓰임 · 화면 33곳: bqgallery, budgetdash, cheongmo, cmresult, cmteam, dayplan, desk, helpdesk, wiki, exedit, familymap, guests, invmanners, mfexport, mfleaflet, moneyplan …"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. wm-ptab",1:"2. sm",2:"3. whm-os",3:"4. bf-mode",4:"5. th-len",5:"6. pb-seg"}},options:[0,1,2,3,4,5]}},render:e=>s("seg",e.모양)},u={name:".st-mode · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.st-mode` · web-prototype/styles/00_start.css · 모양 2가지 · 14번 쓰임 · 화면 2곳: afterparty, firstthree"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. on"}},options:[0,1]}},render:e=>s("st-mode",e.모양)},a={name:".me-sw · 내 정보",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.me-sw` · web-prototype/styles/50_me.css · 모양 2가지 · 8번 쓰임 · 화면 2곳: settings, mfleaflet"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. on",1:"2. 기본 · 시트"}},options:[0,1]}},render:e=>s("me-sw",e.모양)},c={name:".dc-mode · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.dc-mode` · web-prototype/styles/30_decide.css · 모양 2가지 · 6번 쓰임 · 화면 1곳: split"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. on"}},options:[0,1]}},render:e=>s("dc-mode",e.모양)},p={name:".cm-seg · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.cm-seg` · web-prototype/styles/40_shared.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: crewplan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("cm-seg",e.모양)},C={name:".cm2-mode · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.cm2-mode` · web-prototype/styles/74_cheongmo.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: season"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("cm2-mode",e.모양)},m={name:".cx-tabs · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.cx-tabs` · web-prototype/modules/carepath.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: careresult"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("cx-tabs",e.모양)},d={name:".nd-toggle · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.nd-toggle` · web-prototype/styles/84_nudge.css · 모양 2가지 · 4번 쓰임 · 화면 1곳: nudgeletter"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. on"}},options:[0,1]}},render:e=>s("nd-toggle",e.모양)},l={name:".wm-seg · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.wm-seg` · web-prototype/styles/96_webmeet.css · 모양 2가지 · 4번 쓰임 · 화면 2곳: mfexport, webmeet"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. mfx-seg"}},options:[0,1]}},render:e=>s("wm-seg",e.모양)},B={name:".ex-tplbar · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ex-tplbar` · web-prototype/styles/20_explore.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: invpreview"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("ex-tplbar",e.모양)},i={name:".dc-modes · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.dc-modes` · web-prototype/styles/30_decide.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: split"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("dc-modes",e.모양)},g={name:".me-modes · 내 정보",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.me-modes` · web-prototype/styles/50_me.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: mymode"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("me-modes",e.모양)},A={name:".cm2-modebar · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.cm2-modebar` · web-prototype/styles/74_cheongmo.css · 모양 1가지 · 2번 쓰임 · 화면 2곳: cheongmo, cmresult"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("cm2-modebar",e.모양)},y={name:".cm2-modes · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.cm2-modes` · web-prototype/styles/74_cheongmo.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: season"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("cm2-modes",e.모양)},x={name:".pv-seg · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pv-seg` · web-prototype/styles/81_halltype.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: hallpublic"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("pv-seg",e.모양)},_={name:".pc-seg · 내 정보",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pc-seg` · web-prototype/styles/88_plancompare.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: plan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("pc-seg",e.모양)},b={name:".pc-toggle · 내 정보",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pc-toggle` · web-prototype/styles/88_plancompare.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: plan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("pc-toggle",e.모양)},D={name:".fg-modes · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.fg-modes` · web-prototype/styles/96_farguests.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: farguests"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("fg-modes",e.모양)},f={name:".fu-sw · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.fu-sw` · web-prototype/modules/future.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: homecap"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("fu-sw",e.모양)},k=["Default","WithIcon","H_pr_seg","H_seg","H_st_mode","H_me_sw","H_dc_mode","H_cm_seg","H_cm2_mode","H_cx_tabs","H_nd_toggle","H_wm_seg","H_ex_tplbar","H_dc_modes","H_me_modes","H_cm2_modebar","H_cm2_modes","H_pv_seg","H_pc_seg","H_pc_toggle","H_fg_modes","H_fu_sw"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"K.Default",...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"K.WithIcon",...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".pr-seg · 시작",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pr-seg\` · web-prototype/styles/96_prog.css · 모양 1가지 · 24번 쓰임 · 화면 1곳: prog"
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
  render: a => renderComp("pr-seg", a.모양)
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: ".seg · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.seg\` · web-prototype/styles/base.css · 모양 6가지 · 22번 쓰임 · 화면 33곳: bqgallery, budgetdash, cheongmo, cmresult, cmteam, dayplan, desk, helpdesk, wiki, exedit, familymap, guests, invmanners, mfexport, mfleaflet, moneyplan …"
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
          "0": "1. wm-ptab",
          "1": "2. sm",
          "2": "3. whm-os",
          "3": "4. bf-mode",
          "4": "5. th-len",
          "5": "6. pb-seg"
        }
      },
      options: [0, 1, 2, 3, 4, 5]
    }
  },
  render: a => renderComp("seg", a.모양)
}`,...t.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: ".st-mode · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.st-mode\` · web-prototype/styles/00_start.css · 모양 2가지 · 14번 쓰임 · 화면 2곳: afterparty, firstthree"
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
          "1": "2. on"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("st-mode", a.모양)
}`,...u.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: ".me-sw · 내 정보",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.me-sw\` · web-prototype/styles/50_me.css · 모양 2가지 · 8번 쓰임 · 화면 2곳: settings, mfleaflet"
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
          "0": "1. on",
          "1": "2. 기본 · 시트"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("me-sw", a.모양)
}`,...a.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: ".dc-mode · 결정함",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.dc-mode\` · web-prototype/styles/30_decide.css · 모양 2가지 · 6번 쓰임 · 화면 1곳: split"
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
          "1": "2. on"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("dc-mode", a.모양)
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: ".cm-seg · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.cm-seg\` · web-prototype/styles/40_shared.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: crewplan"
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
  render: a => renderComp("cm-seg", a.모양)
}`,...p.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: ".cm2-mode · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.cm2-mode\` · web-prototype/styles/74_cheongmo.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: season"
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
  render: a => renderComp("cm2-mode", a.모양)
}`,...C.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: ".cx-tabs · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.cx-tabs\` · web-prototype/modules/carepath.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: careresult"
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
  render: a => renderComp("cx-tabs", a.모양)
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: ".nd-toggle · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.nd-toggle\` · web-prototype/styles/84_nudge.css · 모양 2가지 · 4번 쓰임 · 화면 1곳: nudgeletter"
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
          "1": "2. on"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("nd-toggle", a.모양)
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: ".wm-seg · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.wm-seg\` · web-prototype/styles/96_webmeet.css · 모양 2가지 · 4번 쓰임 · 화면 2곳: mfexport, webmeet"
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
          "1": "2. mfx-seg"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("wm-seg", a.모양)
}`,...l.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: ".ex-tplbar · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ex-tplbar\` · web-prototype/styles/20_explore.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: invpreview"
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
  render: a => renderComp("ex-tplbar", a.모양)
}`,...B.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: ".dc-modes · 결정함",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.dc-modes\` · web-prototype/styles/30_decide.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: split"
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
  render: a => renderComp("dc-modes", a.모양)
}`,...i.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: ".me-modes · 내 정보",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.me-modes\` · web-prototype/styles/50_me.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: mymode"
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
  render: a => renderComp("me-modes", a.모양)
}`,...g.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: ".cm2-modebar · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.cm2-modebar\` · web-prototype/styles/74_cheongmo.css · 모양 1가지 · 2번 쓰임 · 화면 2곳: cheongmo, cmresult"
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
  render: a => renderComp("cm2-modebar", a.모양)
}`,...A.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: ".cm2-modes · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.cm2-modes\` · web-prototype/styles/74_cheongmo.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: season"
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
  render: a => renderComp("cm2-modes", a.모양)
}`,...y.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: ".pv-seg · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pv-seg\` · web-prototype/styles/81_halltype.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: hallpublic"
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
  render: a => renderComp("pv-seg", a.모양)
}`,...x.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: ".pc-seg · 내 정보",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pc-seg\` · web-prototype/styles/88_plancompare.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: plan"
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
  render: a => renderComp("pc-seg", a.모양)
}`,..._.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: ".pc-toggle · 내 정보",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pc-toggle\` · web-prototype/styles/88_plancompare.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: plan"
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
  render: a => renderComp("pc-toggle", a.모양)
}`,...b.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: ".fg-modes · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.fg-modes\` · web-prototype/styles/96_farguests.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: farguests"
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
  render: a => renderComp("fg-modes", a.모양)
}`,...D.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: ".fu-sw · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.fu-sw\` · web-prototype/modules/future.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: homecap"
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
  render: a => renderComp("fu-sw", a.모양)
}`,...f.parameters?.docs?.source}}};export{n as Default,C as H_cm2_mode,A as H_cm2_modebar,y as H_cm2_modes,p as H_cm_seg,m as H_cx_tabs,c as H_dc_mode,i as H_dc_modes,B as H_ex_tplbar,D as H_fg_modes,f as H_fu_sw,g as H_me_modes,a as H_me_sw,d as H_nd_toggle,_ as H_pc_seg,b as H_pc_toggle,r as H_pr_seg,x as H_pv_seg,t as H_seg,u as H_st_mode,l as H_wm_seg,o as WithIcon,k as __namedExportsOrder,v as default};
