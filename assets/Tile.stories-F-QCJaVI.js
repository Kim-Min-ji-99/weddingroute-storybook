import{C as g}from"./curated-CJ24rV4v.js";import{renderComp as s}from"./catalog-Bd4poqiu.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-CQkYJBqi.js";import"./taxonomy-DnJSeMAL.js";const y=g.Tile||{},F={title:"Components/Tile",tags:["autodocs"],parameters:{docs:{description:{component:"**타일 · 격자** — 같은 크기 칸을 격자로 늘어놓아요(바로가기 · 사진 고르기 · 칸 표).\n\n**쓰는 규칙**\n\n- 4칸 · 2칸 격자\n\n### 시안에서 모은 같은 종류 · 14개\n\n왼쪽 목록에서 하나씩 열어 '모양' 컨트롤로 변형을 봐요.\n\n| 클래스 | 화면 묶음 | 쓰인 횟수 | 모양 | 원본 |\n|---|---|---|---|---|\n| `.tile` | 홈 | 122 | 1 | `base.css` |\n| `.qn-topic` | 오늘의 질문 | 20 | 1 | `modules/qna.css` |\n| `.tiles` | 홈 | 18 | 2 | `base.css` |\n| `.grid2` | 탐색 | 15 | 2 | `base.css` |\n| `.hs-tgrid` | 탐색 | 6 | 1 | `26_house.css` |\n| `.cx-cc` | 탐색 | 6 | 3 | `modules/carepath.css` |\n| `.ht-grid` | 탐색 | 4 | 1 | `81_halltype.css` |\n| `.st-cells` | 그 밖 | 2 | 1 | `00_start.css` |\n| `.dc-grid` | 결정함 | 2 | 1 | `30_decide.css` |\n| `.me-els` | 내 정보 | 2 | 1 | `50_me.css` |\n| `.cm2-grid` | 탐색 | 2 | 1 | `74_cheongmo.css` |\n| `.pc-grid` | 내 정보 | 2 | 1 | `88_plancompare.css` |\n| `.pd-cell` | 탐색 | 2 | 1 | `90_pdate.css` |\n| `.bqg-grid` | 탐색 | 2 | 1 | `96_bqgallery.css` |"}}}},n=y.Default,r={name:".tile · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.tile` · web-prototype/styles/base.css · 모양 1가지 · 122번 쓰임 · 화면 9곳: home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, me, psecretpartner"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("tile",e.모양)},o={name:".qn-topic · 오늘의 질문",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.qn-topic` · web-prototype/modules/qna.css · 모양 1가지 · 20번 쓰임 · 화면 1곳: qnahome"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("qn-topic",e.모양)},t={name:".tiles · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.tiles` · web-prototype/styles/base.css · 모양 2가지 · 18번 쓰임 · 화면 9곳: home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner, me"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. me-tiles",1:"2. 기본"}},options:[0,1]}},render:e=>s("tiles",e.모양)},u={name:".grid2 · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.grid2` · web-prototype/styles/base.css · 모양 2가지 · 15번 쓰임 · 화면 8곳: dress, dressresult, duefirst, duelater, explore, photog, photogfind, bouquet"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. bq-shapes",1:"2. 기본"}},options:[0,1]}},render:e=>s("grid2",e.모양)},a={name:".hs-tgrid · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.hs-tgrid` · web-prototype/styles/26_house.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: housetaste"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("hs-tgrid",e.모양)},c={name:".cx-cc · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.cx-cc` · web-prototype/modules/carepath.css · 모양 3가지 · 6번 쓰임 · 화면 1곳: careresult"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. v-self",1:"2. v-pro",2:"3. v-late"}},options:[0,1,2]}},render:e=>s("cx-cc",e.모양)},p={name:".ht-grid · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ht-grid` · web-prototype/styles/81_halltype.css · 모양 1가지 · 4번 쓰임 · 화면 1곳: halltype"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("ht-grid",e.모양)},C={name:".st-cells · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.st-cells` · web-prototype/styles/00_start.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: partnercode"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("st-cells",e.모양)},d={name:".dc-grid · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.dc-grid` · web-prototype/styles/30_decide.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: precheck"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("dc-grid",e.모양)},i={name:".me-els · 내 정보",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.me-els` · web-prototype/styles/50_me.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: mymode"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("me-els",e.모양)},l={name:".cm2-grid · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.cm2-grid` · web-prototype/styles/74_cheongmo.css · 모양 1가지 · 2번 쓰임 · 화면 2곳: cheongmo, cmresult"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("cm2-grid",e.모양)},m={name:".pc-grid · 내 정보",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pc-grid` · web-prototype/styles/88_plancompare.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: plan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("pc-grid",e.모양)},B={name:".pd-cell · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pd-cell` · web-prototype/styles/90_pdate.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: pplan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("pd-cell",e.모양)},A={name:".bqg-grid · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.bqg-grid` · web-prototype/styles/96_bqgallery.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: bqgallery"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("bqg-grid",e.모양)},f=["Default","H_tile","H_qn_topic","H_tiles","H_grid2","H_hs_tgrid","H_cx_cc","H_ht_grid","H_st_cells","H_dc_grid","H_me_els","H_cm2_grid","H_pc_grid","H_pd_cell","H_bqg_grid"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"K.Default",...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".tile · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.tile\` · web-prototype/styles/base.css · 모양 1가지 · 122번 쓰임 · 화면 9곳: home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, me, psecretpartner"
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
  render: a => renderComp("tile", a.모양)
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: ".qn-topic · 오늘의 질문",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.qn-topic\` · web-prototype/modules/qna.css · 모양 1가지 · 20번 쓰임 · 화면 1곳: qnahome"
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
  render: a => renderComp("qn-topic", a.모양)
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: ".tiles · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.tiles\` · web-prototype/styles/base.css · 모양 2가지 · 18번 쓰임 · 화면 9곳: home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner, me"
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
          "0": "1. me-tiles",
          "1": "2. 기본"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("tiles", a.모양)
}`,...t.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: ".grid2 · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.grid2\` · web-prototype/styles/base.css · 모양 2가지 · 15번 쓰임 · 화면 8곳: dress, dressresult, duefirst, duelater, explore, photog, photogfind, bouquet"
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
          "0": "1. bq-shapes",
          "1": "2. 기본"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("grid2", a.모양)
}`,...u.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: ".hs-tgrid · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hs-tgrid\` · web-prototype/styles/26_house.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: housetaste"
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
  render: a => renderComp("hs-tgrid", a.모양)
}`,...a.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: ".cx-cc · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.cx-cc\` · web-prototype/modules/carepath.css · 모양 3가지 · 6번 쓰임 · 화면 1곳: careresult"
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
          "0": "1. v-self",
          "1": "2. v-pro",
          "2": "3. v-late"
        }
      },
      options: [0, 1, 2]
    }
  },
  render: a => renderComp("cx-cc", a.모양)
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: ".ht-grid · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ht-grid\` · web-prototype/styles/81_halltype.css · 모양 1가지 · 4번 쓰임 · 화면 1곳: halltype"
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
  render: a => renderComp("ht-grid", a.모양)
}`,...p.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: ".st-cells · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.st-cells\` · web-prototype/styles/00_start.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: partnercode"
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
  render: a => renderComp("st-cells", a.모양)
}`,...C.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: ".dc-grid · 결정함",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.dc-grid\` · web-prototype/styles/30_decide.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: precheck"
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
  render: a => renderComp("dc-grid", a.모양)
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: ".me-els · 내 정보",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.me-els\` · web-prototype/styles/50_me.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: mymode"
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
  render: a => renderComp("me-els", a.모양)
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: ".cm2-grid · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.cm2-grid\` · web-prototype/styles/74_cheongmo.css · 모양 1가지 · 2번 쓰임 · 화면 2곳: cheongmo, cmresult"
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
  render: a => renderComp("cm2-grid", a.모양)
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: ".pc-grid · 내 정보",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pc-grid\` · web-prototype/styles/88_plancompare.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: plan"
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
  render: a => renderComp("pc-grid", a.모양)
}`,...m.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: ".pd-cell · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pd-cell\` · web-prototype/styles/90_pdate.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: pplan"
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
  render: a => renderComp("pd-cell", a.모양)
}`,...B.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: ".bqg-grid · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.bqg-grid\` · web-prototype/styles/96_bqgallery.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: bqgallery"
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
  render: a => renderComp("bqg-grid", a.모양)
}`,...A.parameters?.docs?.source}}};export{n as Default,A as H_bqg_grid,l as H_cm2_grid,c as H_cx_cc,d as H_dc_grid,u as H_grid2,a as H_hs_tgrid,p as H_ht_grid,i as H_me_els,m as H_pc_grid,B as H_pd_cell,o as H_qn_topic,C as H_st_cells,r as H_tile,t as H_tiles,f as __namedExportsOrder,F as default};
