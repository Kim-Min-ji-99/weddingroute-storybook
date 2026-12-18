import"./curated-DIUOdmt5.js";import{renderComp as n}from"./catalog-6hMZs7u2.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-ChjvDzoD.js";const D={title:"Components/Calendar",tags:["autodocs"],parameters:{docs:{description:{component:"**달력 · 날짜** — 날짜를 고르거나 일정 · 디데이를 보여 줘요.\n\n**쓰는 규칙**\n\n- 특일 정보는 공식 자료를 다시 확인해요\n\n### 시안에서 모은 같은 종류 · 15개\n\n왼쪽 목록에서 하나씩 열어 '모양' 컨트롤로 변형을 봐요.\n\n| 클래스 | 화면 묶음 | 쓰인 횟수 | 모양 | 원본 |\n|---|---|---|---|---|\n| `.pl-dd` | 내 정보 | 18 | 2 | `67_plan.css` |\n| `.hm-date` | 홈 | 16 | 1 | `64_flow.css` |\n| `.hw-day` | 홈 | 16 | 1 | `96_homeweek.css` |\n| `.ex-dd` | 탐색 | 16 | 3 | `97_due.css` |\n| `.lf-today` | 그 밖 | 8 | 1 | `modules/life.css` |\n| `.pd-cal` | 시작 | 4 | 2 | `90_pdate.css` |\n| `.mn-ym` | 그 밖 | 4 | 2 | `modules/money.css` |\n| `.qn-month` | 오늘의 질문 | 4 | 1 | `modules/qna.css` |\n| `.wi-cal` | 받는 사람 화면 | 2 | 1 | `60_web.css` |\n| `.clc-day` | 홈 | 2 | 1 | `96_cal.css` |\n| `.ra-date` | 탐색 | 2 | 1 | `97_rapport.css` |\n| `.fu-yrs` | 그 밖 | 2 | 1 | `modules/future.css` |\n| `.qn-months` | 오늘의 질문 | 2 | 1 | `modules/qna.css` |\n| `.ex-cal` | 탐색 | 1 | 1 | `20_explore.css` |\n| `.me-cal` | 내 정보 | 1 | 1 | `50_me.css` |"}}}},s={name:"Default · .pl-dd",parameters:{frame:"none",docs:{description:{story:"`.pl-dd` · web-prototype/styles/67_plan.css · 모양 2가지 · 18번 쓰임 · 화면 3곳: plan, plancheckout, planrefund"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. pr-months",1:"2. 기본"}},options:[0,1]}},render:e=>n("pl-dd",e.모양)},o={name:".hm-date · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.hm-date` · web-prototype/styles/64_flow.css · 모양 1가지 · 16번 쓰임 · 화면 8곳: home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. md-nodate-card"}},options:[0]}},render:e=>n("hm-date",e.모양)},r={name:".hw-day · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.hw-day` · web-prototype/styles/96_homeweek.css · 모양 1가지 · 16번 쓰임 · 화면 8곳: home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("hw-day",e.모양)},a={name:".ex-dd · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ex-dd` · web-prototype/styles/97_due.css · 모양 3가지 · 16번 쓰임 · 화면 1곳: explore"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. now",2:"3. late"}},options:[0,1,2]}},render:e=>n("ex-dd",e.모양)},t={name:".lf-today · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.lf-today` · web-prototype/modules/life.css · 모양 1가지 · 8번 쓰임 · 화면 1곳: econtoday"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("lf-today",e.모양)},u={name:".pd-cal · 시작",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pd-cal` · web-prototype/styles/90_pdate.css · 모양 2가지 · 4번 쓰임 · 화면 2곳: afterob, loveday"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. lv-cal ob-cal",1:"2. aob-cal"}},options:[0,1]}},render:e=>n("pd-cal",e.모양)},c={name:".mn-ym · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.mn-ym` · web-prototype/modules/money.css · 모양 2가지 · 4번 쓰임 · 화면 2곳: payplan, moneyplan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. 기본 · 시트"}},options:[0,1]}},render:e=>n("mn-ym",e.모양)},p={name:".qn-month · 오늘의 질문",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.qn-month` · web-prototype/modules/qna.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: qnahome, report"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("qn-month",e.모양)},C={name:".wi-cal · 받는 사람 화면",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.wi-cal` · web-prototype/styles/60_web.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webinv"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("wi-cal",e.모양)},d={name:".clc-day · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.clc-day` · web-prototype/styles/96_cal.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: checklist"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("clc-day",e.모양)},m={name:".ra-date · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ra-date` · web-prototype/styles/97_rapport.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: rapport"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("ra-date",e.모양)},l={name:".fu-yrs · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.fu-yrs` · web-prototype/modules/future.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: yeardetail"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("fu-yrs",e.모양)},B={name:".qn-months · 오늘의 질문",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.qn-months` · web-prototype/modules/qna.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: qnahome"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("qn-months",e.모양)},i={name:".ex-cal · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ex-cal` · web-prototype/styles/20_explore.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: cmteam"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본 · 시트"}},options:[0]}},render:e=>n("ex-cal",e.모양)},A={name:".me-cal · 내 정보",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.me-cal` · web-prototype/styles/50_me.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: registry"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본 · 시트"}},options:[0]}},render:e=>n("me-cal",e.모양)},h=["Default","H_hm_date","H_hw_day","H_ex_dd","H_lf_today","H_pd_cal","H_mn_ym","H_qn_month","H_wi_cal","H_clc_day","H_ra_date","H_fu_yrs","H_qn_months","H_ex_cal","H_me_cal"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Default · .pl-dd",
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pl-dd\` · web-prototype/styles/67_plan.css · 모양 2가지 · 18번 쓰임 · 화면 3곳: plan, plancheckout, planrefund"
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
          "0": "1. pr-months",
          "1": "2. 기본"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("pl-dd", a.모양)
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: ".hm-date · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hm-date\` · web-prototype/styles/64_flow.css · 모양 1가지 · 16번 쓰임 · 화면 8곳: home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner"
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
          "0": "1. md-nodate-card"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("hm-date", a.모양)
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".hw-day · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hw-day\` · web-prototype/styles/96_homeweek.css · 모양 1가지 · 16번 쓰임 · 화면 8곳: home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner"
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
  render: a => renderComp("hw-day", a.모양)
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: ".ex-dd · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ex-dd\` · web-prototype/styles/97_due.css · 모양 3가지 · 16번 쓰임 · 화면 1곳: explore"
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
          "1": "2. now",
          "2": "3. late"
        }
      },
      options: [0, 1, 2]
    }
  },
  render: a => renderComp("ex-dd", a.모양)
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: ".lf-today · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.lf-today\` · web-prototype/modules/life.css · 모양 1가지 · 8번 쓰임 · 화면 1곳: econtoday"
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
  render: a => renderComp("lf-today", a.모양)
}`,...t.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: ".pd-cal · 시작",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pd-cal\` · web-prototype/styles/90_pdate.css · 모양 2가지 · 4번 쓰임 · 화면 2곳: afterob, loveday"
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
          "0": "1. lv-cal ob-cal",
          "1": "2. aob-cal"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("pd-cal", a.모양)
}`,...u.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: ".mn-ym · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.mn-ym\` · web-prototype/modules/money.css · 모양 2가지 · 4번 쓰임 · 화면 2곳: payplan, moneyplan"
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
  render: a => renderComp("mn-ym", a.모양)
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: ".qn-month · 오늘의 질문",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.qn-month\` · web-prototype/modules/qna.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: qnahome, report"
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
  render: a => renderComp("qn-month", a.모양)
}`,...p.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: ".wi-cal · 받는 사람 화면",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.wi-cal\` · web-prototype/styles/60_web.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webinv"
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
  render: a => renderComp("wi-cal", a.모양)
}`,...C.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: ".clc-day · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.clc-day\` · web-prototype/styles/96_cal.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: checklist"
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
  render: a => renderComp("clc-day", a.모양)
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: ".ra-date · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ra-date\` · web-prototype/styles/97_rapport.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: rapport"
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
  render: a => renderComp("ra-date", a.모양)
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: ".fu-yrs · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.fu-yrs\` · web-prototype/modules/future.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: yeardetail"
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
  render: a => renderComp("fu-yrs", a.모양)
}`,...l.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: ".qn-months · 오늘의 질문",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.qn-months\` · web-prototype/modules/qna.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: qnahome"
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
  render: a => renderComp("qn-months", a.모양)
}`,...B.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: ".ex-cal · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ex-cal\` · web-prototype/styles/20_explore.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: cmteam"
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
  render: a => renderComp("ex-cal", a.모양)
}`,...i.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: ".me-cal · 내 정보",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.me-cal\` · web-prototype/styles/50_me.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: registry"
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
  render: a => renderComp("me-cal", a.모양)
}`,...A.parameters?.docs?.source}}};export{s as Default,d as H_clc_day,i as H_ex_cal,a as H_ex_dd,l as H_fu_yrs,o as H_hm_date,r as H_hw_day,t as H_lf_today,A as H_me_cal,c as H_mn_ym,u as H_pd_cal,p as H_qn_month,B as H_qn_months,m as H_ra_date,C as H_wi_cal,h as __namedExportsOrder,D as default};
