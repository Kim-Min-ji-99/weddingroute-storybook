import"./curated-DIUOdmt5.js";import{renderComp as n}from"./catalog-6hMZs7u2.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-ChjvDzoD.js";const I={title:"Components/Input",tags:["autodocs"],parameters:{docs:{description:{component:"**입력** — 글자 · 숫자 · 날짜를 적는 칸이에요(이름 · 금액 · 메모 · 주소 · 키보드).\n\n**쓰는 규칙**\n\n- 적은 것은 서버에 저장 · 카카오 장소 정보는 장소 id만\n\n### 시안에서 모은 같은 종류 · 28개\n\n왼쪽 목록에서 하나씩 열어 '모양' 컨트롤로 변형을 봐요.\n\n| 클래스 | 화면 묶음 | 쓰인 횟수 | 모양 | 원본 |\n|---|---|---|---|---|\n| `.lf-field` | 그 밖 | 40 | 2 | `modules/future.css` |\n| `.pd-in` | 탐색 | 35 | 3 | `96_pdetail.css` |\n| `.lf-in` | 그 밖 | 26 | 2 | `modules/life.css` |\n| `.wb-url` | 받는 사람 화면 | 20 | 1 | `60_web.css` |\n| `.ex-dropzone` | 탐색 | 14 | 2 | `63_start_plan.css` |\n| `.st-name` | 시작 | 10 | 2 | `00_start.css` |\n| `.pd-form` | 탐색 | 10 | 2 | `96_pdetail.css` |\n| `.wb-in` | 받는 사람 화면 | 6 | 1 | `60_web.css` |\n| `.bf-range` | 탐색 | 6 | 1 | `97_budgetfit.css` |\n| `.st-names` | 시작 | 5 | 2 | `00_start.css` |\n| `.hr-search` | 탐색 | 5 | 2 | `20_explore.css` |\n| `.kbd` | 탐색 | 4 | 1 | `base.css` |\n| `.me-in` | 내 정보 | 4 | 1 | `50_me.css` |\n| `.ivp-add` | 탐색 | 4 | 2 | `64_flow.css` |\n| `.nd-ta` | 그 밖 | 4 | 1 | `84_nudge.css` |\n| `.mfl-form` | 탐색 | 4 | 1 | `96_meetprep.css` |\n| `.pd-dt` | 탐색 | 4 | 1 | `96_pdetail.css` |\n| `.code` | 받는 사람 화면 | 2 | 1 | `base.css` |\n| `.st-paste` | 그 밖 | 2 | 1 | `00_start.css` |\n| `.dm-name` | 탐색 | 2 | 1 | `21_dressmemo.css` |\n| `.wi-name` | 받는 사람 화면 | 2 | 1 | `60_web.css` |\n| `.nm-names` | 시작 | 2 | 1 | `96_auth.css` |\n| `.bd-range` | 결정함 | 2 | 1 | `97_budgetdash.css` |\n| `.pg-add` | 탐색 | 2 | 1 | `97_meetinvite.css` |\n| `.ra-datebtn` | 탐색 | 2 | 1 | `97_rapport.css` |\n| `.cc-add` | 결정함 | 2 | 1 | `modules/contractcheck.css` |\n| `.iab-url` | 그 밖 | 2 | 1 | `modules/inapp.css` |\n| `.tp-wheel` | 탐색 | 1 | 1 | `96_pplan2.css` |"}}}},s={name:"Default · .lf-field",parameters:{frame:"none",docs:{description:{story:"`.lf-field` · web-prototype/modules/future.css · 모양 2가지 · 40번 쓰임 · 화면 6곳: investlog, okplan, yeardetail, moneyplan, moneyyear, payplan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. 기본 · 시트"}},options:[0,1]}},render:e=>n("lf-field",e.모양)},r={name:".pd-in · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pd-in` · web-prototype/styles/96_pdetail.css · 모양 3가지 · 35번 쓰임 · 화면 1곳: pdetail"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. half",1:"2. 기본",2:"3. tp-free · 시트"}},options:[0,1,2]}},render:e=>n("pd-in",e.모양)},o={name:".lf-in · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.lf-in` · web-prototype/modules/life.css · 모양 2가지 · 26번 쓰임 · 화면 6곳: investlog, okplan, yeardetail, moneyplan, moneyyear, payplan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. 기본 · 시트"}},options:[0,1]}},render:e=>n("lf-in",e.모양)},t={name:".wb-url · 받는 사람 화면",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.wb-url` · web-prototype/styles/60_web.css · 모양 1가지 · 20번 쓰임 · 화면 10곳: webcm, webcrew, webhome, webinv, webmeet, webmeetinv, webnudge, webparent, webpartner, webvote"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("wb-url",e.모양)},a={name:".ex-dropzone · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ex-dropzone` · web-prototype/styles/63_start_plan.css · 모양 2가지 · 14번 쓰임 · 화면 3곳: duefirst, duelater, explore"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. ex-offdrop",1:"2. 기본"}},options:[0,1]}},render:e=>n("ex-dropzone",e.모양)},u={name:".st-name · 시작",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.st-name` · web-prototype/styles/00_start.css · 모양 2가지 · 10번 쓰임 · 화면 3곳: afterob, onboard, me"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. 기본 · 시트"}},options:[0,1]}},render:e=>n("st-name",e.모양)},p={name:".pd-form · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pd-form` · web-prototype/styles/96_pdetail.css · 모양 2가지 · 10번 쓰임 · 화면 1곳: pdetail"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. row",1:"2. 기본"}},options:[0,1]}},render:e=>n("pd-form",e.모양)},C={name:".wb-in · 받는 사람 화면",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.wb-in` · web-prototype/styles/60_web.css · 모양 1가지 · 6번 쓰임 · 화면 3곳: webcm, webmeet, webvote"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("wb-in",e.모양)},c={name:".bf-range · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.bf-range` · web-prototype/styles/97_budgetfit.css · 모양 1가지 · 6번 쓰임 · 화면 3곳: bfbudget, bfbudget0, bfscore"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("bf-range",e.모양)},d={name:".st-names · 시작",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.st-names` · web-prototype/styles/00_start.css · 모양 2가지 · 5번 쓰임 · 화면 3곳: afterob, onboard, me"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. me-names · 시트"}},options:[0,1]}},render:e=>n("st-names",e.모양)},m={name:".hr-search · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.hr-search` · web-prototype/styles/20_explore.css · 모양 2가지 · 5번 쓰임 · 화면 3곳: hallmap, wiki, cmteam"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. 기본 · 시트"}},options:[0,1]}},render:e=>n("hr-search",e.모양)},i={name:".kbd · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.kbd` · web-prototype/styles/base.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: dressmemo, hallmap"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("kbd",e.모양)},B={name:".me-in · 내 정보",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.me-in` · web-prototype/styles/50_me.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: feedback, invmanners"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("me-in",e.모양)},l={name:".ivp-add · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ivp-add` · web-prototype/styles/64_flow.css · 모양 2가지 · 4번 쓰임 · 화면 1곳: invedit"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. wide"}},options:[0,1]}},render:e=>n("ivp-add",e.모양)},A={name:".nd-ta · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.nd-ta` · web-prototype/styles/84_nudge.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: nudgeletter, repropsurvey"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("nd-ta",e.모양)},y={name:".mfl-form · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.mfl-form` · web-prototype/styles/96_meetprep.css · 모양 1가지 · 4번 쓰임 · 화면 1곳: mfleaflet"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("mfl-form",e.모양)},b={name:".pd-dt · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pd-dt` · web-prototype/styles/96_pdetail.css · 모양 1가지 · 4번 쓰임 · 화면 1곳: pdetail"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. empty pd-pick"}},options:[0]}},render:e=>n("pd-dt",e.모양)},g={name:".code · 받는 사람 화면",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.code` · web-prototype/styles/base.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webpartner"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("code",e.모양)},_={name:".st-paste · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.st-paste` · web-prototype/styles/00_start.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: partnercode"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("st-paste",e.모양)},D={name:".dm-name · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.dm-name` · web-prototype/styles/21_dressmemo.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: dressmemo"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("dm-name",e.모양)},x={name:".wi-name · 받는 사람 화면",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.wi-name` · web-prototype/styles/60_web.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webinv"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("wi-name",e.모양)},f={name:".nm-names · 시작",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.nm-names` · web-prototype/styles/96_auth.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: names"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("nm-names",e.모양)},w={name:".bd-range · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.bd-range` · web-prototype/styles/97_budgetdash.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: budgetdash"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("bd-range",e.모양)},F={name:".pg-add · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pg-add` · web-prototype/styles/97_meetinvite.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: meetinvite"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("pg-add",e.모양)},T={name:".ra-datebtn · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ra-datebtn` · web-prototype/styles/97_rapport.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: rapport"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("ra-datebtn",e.모양)},H={name:".cc-add · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.cc-add` · web-prototype/modules/contractcheck.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: contractcheck"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("cc-add",e.모양)},h={name:".iab-url · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.iab-url` · web-prototype/modules/inapp.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: crewmember"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("iab-url",e.모양)},v={name:".tp-wheel · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.tp-wheel` · web-prototype/styles/96_pplan2.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: pdetail"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본 · 시트"}},options:[0]}},render:e=>n("tp-wheel",e.모양)},O=["Default","H_pd_in","H_lf_in","H_wb_url","H_ex_dropzone","H_st_name","H_pd_form","H_wb_in","H_bf_range","H_st_names","H_hr_search","H_kbd","H_me_in","H_ivp_add","H_nd_ta","H_mfl_form","H_pd_dt","H_code","H_st_paste","H_dm_name","H_wi_name","H_nm_names","H_bd_range","H_pg_add","H_ra_datebtn","H_cc_add","H_iab_url","H_tp_wheel"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Default · .lf-field",
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.lf-field\` · web-prototype/modules/future.css · 모양 2가지 · 40번 쓰임 · 화면 6곳: investlog, okplan, yeardetail, moneyplan, moneyyear, payplan"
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
          "1": "2. 기본 · 시트"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("lf-field", a.모양)
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".pd-in · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pd-in\` · web-prototype/styles/96_pdetail.css · 모양 3가지 · 35번 쓰임 · 화면 1곳: pdetail"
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
          "0": "1. half",
          "1": "2. 기본",
          "2": "3. tp-free · 시트"
        }
      },
      options: [0, 1, 2]
    }
  },
  render: a => renderComp("pd-in", a.모양)
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: ".lf-in · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.lf-in\` · web-prototype/modules/life.css · 모양 2가지 · 26번 쓰임 · 화면 6곳: investlog, okplan, yeardetail, moneyplan, moneyyear, payplan"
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
          "1": "2. 기본 · 시트"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("lf-in", a.모양)
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: ".wb-url · 받는 사람 화면",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.wb-url\` · web-prototype/styles/60_web.css · 모양 1가지 · 20번 쓰임 · 화면 10곳: webcm, webcrew, webhome, webinv, webmeet, webmeetinv, webnudge, webparent, webpartner, webvote"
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
  render: a => renderComp("wb-url", a.모양)
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: ".ex-dropzone · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ex-dropzone\` · web-prototype/styles/63_start_plan.css · 모양 2가지 · 14번 쓰임 · 화면 3곳: duefirst, duelater, explore"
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
          "0": "1. ex-offdrop",
          "1": "2. 기본"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("ex-dropzone", a.모양)
}`,...a.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: ".st-name · 시작",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.st-name\` · web-prototype/styles/00_start.css · 모양 2가지 · 10번 쓰임 · 화면 3곳: afterob, onboard, me"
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
          "1": "2. 기본 · 시트"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("st-name", a.모양)
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: ".pd-form · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pd-form\` · web-prototype/styles/96_pdetail.css · 모양 2가지 · 10번 쓰임 · 화면 1곳: pdetail"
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
          "0": "1. row",
          "1": "2. 기본"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("pd-form", a.모양)
}`,...p.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: ".wb-in · 받는 사람 화면",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.wb-in\` · web-prototype/styles/60_web.css · 모양 1가지 · 6번 쓰임 · 화면 3곳: webcm, webmeet, webvote"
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
  render: a => renderComp("wb-in", a.모양)
}`,...C.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: ".bf-range · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.bf-range\` · web-prototype/styles/97_budgetfit.css · 모양 1가지 · 6번 쓰임 · 화면 3곳: bfbudget, bfbudget0, bfscore"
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
  render: a => renderComp("bf-range", a.모양)
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: ".st-names · 시작",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.st-names\` · web-prototype/styles/00_start.css · 모양 2가지 · 5번 쓰임 · 화면 3곳: afterob, onboard, me"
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
          "1": "2. me-names · 시트"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("st-names", a.모양)
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: ".hr-search · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hr-search\` · web-prototype/styles/20_explore.css · 모양 2가지 · 5번 쓰임 · 화면 3곳: hallmap, wiki, cmteam"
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
          "1": "2. 기본 · 시트"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("hr-search", a.모양)
}`,...m.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: ".kbd · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.kbd\` · web-prototype/styles/base.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: dressmemo, hallmap"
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
  render: a => renderComp("kbd", a.모양)
}`,...i.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: ".me-in · 내 정보",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.me-in\` · web-prototype/styles/50_me.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: feedback, invmanners"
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
  render: a => renderComp("me-in", a.모양)
}`,...B.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: ".ivp-add · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ivp-add\` · web-prototype/styles/64_flow.css · 모양 2가지 · 4번 쓰임 · 화면 1곳: invedit"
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
          "1": "2. wide"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("ivp-add", a.모양)
}`,...l.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: ".nd-ta · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.nd-ta\` · web-prototype/styles/84_nudge.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: nudgeletter, repropsurvey"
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
  render: a => renderComp("nd-ta", a.모양)
}`,...A.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: ".mfl-form · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.mfl-form\` · web-prototype/styles/96_meetprep.css · 모양 1가지 · 4번 쓰임 · 화면 1곳: mfleaflet"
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
  render: a => renderComp("mfl-form", a.모양)
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: ".pd-dt · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pd-dt\` · web-prototype/styles/96_pdetail.css · 모양 1가지 · 4번 쓰임 · 화면 1곳: pdetail"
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
          "0": "1. empty pd-pick"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("pd-dt", a.모양)
}`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: ".code · 받는 사람 화면",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.code\` · web-prototype/styles/base.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webpartner"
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
  render: a => renderComp("code", a.모양)
}`,...g.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: ".st-paste · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.st-paste\` · web-prototype/styles/00_start.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: partnercode"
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
  render: a => renderComp("st-paste", a.모양)
}`,..._.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: ".dm-name · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.dm-name\` · web-prototype/styles/21_dressmemo.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: dressmemo"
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
  render: a => renderComp("dm-name", a.모양)
}`,...D.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: ".wi-name · 받는 사람 화면",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.wi-name\` · web-prototype/styles/60_web.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webinv"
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
  render: a => renderComp("wi-name", a.모양)
}`,...x.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: ".nm-names · 시작",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.nm-names\` · web-prototype/styles/96_auth.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: names"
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
  render: a => renderComp("nm-names", a.모양)
}`,...f.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: ".bd-range · 결정함",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.bd-range\` · web-prototype/styles/97_budgetdash.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: budgetdash"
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
  render: a => renderComp("bd-range", a.모양)
}`,...w.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: ".pg-add · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pg-add\` · web-prototype/styles/97_meetinvite.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: meetinvite"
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
  render: a => renderComp("pg-add", a.모양)
}`,...F.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: ".ra-datebtn · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ra-datebtn\` · web-prototype/styles/97_rapport.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: rapport"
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
  render: a => renderComp("ra-datebtn", a.모양)
}`,...T.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: ".cc-add · 결정함",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.cc-add\` · web-prototype/modules/contractcheck.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: contractcheck"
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
  render: a => renderComp("cc-add", a.모양)
}`,...H.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: ".iab-url · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.iab-url\` · web-prototype/modules/inapp.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: crewmember"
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
  render: a => renderComp("iab-url", a.모양)
}`,...h.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: ".tp-wheel · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.tp-wheel\` · web-prototype/styles/96_pplan2.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: pdetail"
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
          "0": "1. 기본 · 시트"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("tp-wheel", a.모양)
}`,...v.parameters?.docs?.source}}};export{s as Default,w as H_bd_range,c as H_bf_range,H as H_cc_add,g as H_code,D as H_dm_name,a as H_ex_dropzone,m as H_hr_search,h as H_iab_url,l as H_ivp_add,i as H_kbd,o as H_lf_in,B as H_me_in,y as H_mfl_form,A as H_nd_ta,f as H_nm_names,b as H_pd_dt,p as H_pd_form,r as H_pd_in,F as H_pg_add,T as H_ra_datebtn,u as H_st_name,d as H_st_names,_ as H_st_paste,v as H_tp_wheel,C as H_wb_in,t as H_wb_url,x as H_wi_name,O as __namedExportsOrder,I as default};
