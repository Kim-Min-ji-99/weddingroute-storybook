import{C as qe}from"./curated-DxOKpA-j.js";import{renderComp as n}from"./catalog-CzrxBaj3.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-D8fWMsuw.js";const s=qe.Button||{},ze={title:"Components/Button",tags:["autodocs"],parameters:{docs:{description:{component:"**버튼** — 누르면 다음으로 가거나 동작해요. 위계 세 가지 — Primary(.btn.primary · 키컬러 · 화면에서 가장 중요한 한 가지) · Secondary(.btn · 검정 · 기본) · Tertiary(.btn.ghost · 회색 · 보조 · 취소).\n\n**쓰는 규칙**\n\n- Primary 는 한 화면에 하나 · 지금 할 것에만\n- 한 화면에 큰 버튼은 하나\n- 글자 버튼(.btn-txt)은 섹션 안에서만 모양이 잡혀요\n- 밑줄 링크(.link)는 정책 · 자세히 보기처럼 가벼운 이동에만\n\n### 시안에서 모은 같은 종류 · 75개\n\n왼쪽 목록에서 하나씩 열어 '모양' 컨트롤로 변형을 봐요.\n\n| 클래스 | 화면 묶음 | 쓰인 횟수 | 모양 | 원본 |\n|---|---|---|---|---|\n| `.bqg-btn` | 탐색 | 200 | 1 | `96_bqgallery.css` |\n| `.bqg-mixbtn` | 탐색 | 200 | 1 | `96_bqgallery.css` |\n| `.st-shop` | 탐색 | 179 | 6 | `00_start.css` |\n| `.link` | 탐색 | 112 | 5 | `base.css` |\n| `.planpill` | 탐색 | 84 | 1 | `base.css` |\n| `.btn` | 탐색 | 45 | 6 | `base.css` |\n| `.row2` | 탐색 | 34 | 3 | `base.css` |\n| `.ic-btn` | 탐색 | 32 | 1 | `68_explore2.css` |\n| `.gobtn` | 홈 | 30 | 1 | `base.css` |\n| `.dp-more` | 탐색 | 29 | 1 | `64_flow.css` |\n| `.km-pin` | 탐색 | 28 | 1 | `64_flow.css` |\n| `.lf-go` | 그 밖 | 28 | 1 | `modules/life.css` |\n| `.cr-area` | 탐색 | 26 | 1 | `96_care.css` |\n| `.mfp-sec` | 탐색 | 20 | 2 | `96_meetprep.css` |\n| `.qn-topic` | 오늘의 질문 | 20 | 1 | `modules/qna.css` |\n| `.qn-hcard` | 홈 | 18 | 1 | `modules/blessgate.css` |\n| `.phasepill` | 홈 | 16 | 1 | `base.css` |\n| `.td-homelink` | 홈 | 16 | 1 | `71_tasks.css` |\n| `.bp-pill` | 탐색 | 16 | 3 | `97_blesspill.css` |\n| `.fh-cta` | 탐색 | 15 | 2 | `97_hero.css` |\n| `.pc-tg` | 탐색 | 14 | 1 | `72_prep.css` |\n| `.bh-adv` | 홈 | 14 | 1 | `97_blesshome.css` |\n| `.hr-tog` | 탐색 | 13 | 2 | `20_explore.css` |\n| `.st-gift` | 그 밖 | 12 | 1 | `00_start.css` |\n| `.ic-cat` | 탐색 | 12 | 1 | `62_invite.css` |\n| `.pd-tbtn` | 탐색 | 12 | 1 | `96_pplan2.css` |\n| `.dc-type` | 결정함 | 10 | 1 | `30_decide.css` |\n| `.hm-more` | 홈 | 9 | 1 | `10_home.css` |\n| `.pp-node` | 홈 | 8 | 2 | `71_tasks.css` |\n| `.bd-quick` | 탐색 | 8 | 1 | `97_budgetdash.css` |\n| `.ge-add` | 탐색 | 8 | 1 | `97_guestevent.css` |\n| `.mn-add` | 그 밖 | 8 | 1 | `modules/money.css` |\n| `.ex-add` | 탐색 | 6 | 1 | `20_explore.css` |\n| `.gl-acts` | 탐색 | 6 | 1 | `62_invite.css` |\n| `.md-more` | 탐색 | 6 | 1 | `70_modes.css` |\n| `.pr-strip` | 탐색 | 6 | 1 | `96_prog.css` |\n| `.cpa-txt` | 탐색 | 5 | 1 | `modules/carepath.css` |\n| `.dp-go` | 탐색 | 4 | 2 | `62_invite.css` |\n| `.ivp-add` | 탐색 | 4 | 2 | `64_flow.css` |\n| `.pd-dt` | 탐색 | 4 | 1 | `96_pdetail.css` |\n| `.mn-mini` | 그 밖 | 4 | 2 | `modules/money.css` |\n| `.qn-timerow` | 오늘의 질문 | 4 | 1 | `modules/qna.css` |\n| `.sendprev` | 탐색 | 3 | 1 | `base.css` |\n| `.km-out` | 탐색 | 3 | 2 | `64_flow.css` |\n| `.fu-pill` | 그 밖 | 3 | 2 | `modules/future.css` |\n| `.hm-nt` | 홈 | 2 | 1 | `10_home.css` |\n| `.ex-acts` | 탐색 | 2 | 1 | `20_explore.css` |\n| `.me-name` | 내 정보 | 2 | 1 | `50_me.css` |\n| `.wb-no` | 받는 사람 화면 | 2 | 1 | `60_web.css` |\n| `.wi-acc` | 받는 사람 화면 | 2 | 1 | `60_web.css` |\n| `.wi-btns` | 받는 사람 화면 | 2 | 1 | `60_web.css` |\n| `.wi-send` | 받는 사람 화면 | 2 | 1 | `60_web.css` |\n| `.gl-cat` | 결정함 | 2 | 1 | `62_invite.css` |\n| `.dp-add` | 탐색 | 2 | 1 | `64_flow.css` |\n| `.rs-all` | 탐색 | 2 | 1 | `65_more.css` |\n| `.pp-next` | 홈 | 2 | 1 | `71_tasks.css` |\n| `.pp-nx` | 홈 | 2 | 1 | `71_tasks.css` |\n| `.td-savebar` | 홈 | 2 | 1 | `71_tasks.css` |\n| `.cm2-newbtn` | 탐색 | 2 | 1 | `74_cheongmo.css` |\n| `.hd-fabpad` | 탐색 | 2 | 1 | `76_desk.css` |\n| `.pv-links` | 탐색 | 2 | 1 | `81_halltype.css` |\n| `.fm-acts` | 탐색 | 2 | 1 | `96_family.css` |\n| `.pc-next` | 홈 | 2 | 1 | `96_pace.css` |\n| `.hc-txt` | 탐색 | 2 | 1 | `97_hallcall.css` |\n| `.hm-links` | 홈 | 2 | 1 | `97_herobg.css` |\n| `.mi-btns` | 받는 사람 화면 | 2 | 1 | `97_meetinvite.css` |\n| `.pg-add` | 탐색 | 2 | 1 | `97_meetinvite.css` |\n| `.ra-datebtn` | 탐색 | 2 | 1 | `97_rapport.css` |\n| `.rq-acts` | 탐색 | 2 | 1 | `97_rapport2.css` |\n| `.cc-add` | 결정함 | 2 | 1 | `modules/contractcheck.css` |\n| `.cc-how` | 결정함 | 2 | 1 | `modules/contractcheck.css` |\n| `.ps-quick` | 탐색 | 2 | 1 | `modules/posescene.css` |\n| `.psw-mid` | 탐색 | 2 | 1 | `modules/progswipe.css` |\n| `.qn-more` | 오늘의 질문 | 2 | 1 | `modules/qna.css` |\n| `.clc-next` | 홈 | 1 | 1 | `96_cal.css` |"}}}},r=s.PlanPill,o=s.Default,t=s.Hierarchy,a=s.Sizes,u=s.WithIcon,p=s.Disabled,c=s.TextButton,C={name:".bqg-btn · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.bqg-btn` · web-prototype/styles/96_bqgallery.css · 모양 1가지 · 200번 쓰임 · 화면 1곳: bqgallery"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("bqg-btn",e.모양)},d={name:".bqg-mixbtn · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.bqg-mixbtn` · web-prototype/styles/96_bqgallery.css · 모양 1가지 · 200번 쓰임 · 화면 1곳: bqgallery"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("bqg-mixbtn",e.모양)},i={name:".st-shop · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.st-shop` · web-prototype/styles/00_start.css · 모양 6가지 · 179번 쓰임 · 화면 16곳: farguests, hall, hallcompare, hallpref, hallrecord, halltour, rapport, wedeventone, wedmood, blessready, reprop, repropsurvey, blessside, wmlist, wmood, pdetail"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. on",1:"2. wm-mood",2:"3. 기본",3:"4. br-o on",4:"5. br-o",5:"6. fg-mode"}},options:[0,1,2,3,4,5]}},render:e=>n("st-shop",e.모양)},m={name:".link · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.link` · web-prototype/styles/base.css · 모양 5가지 · 112번 쓰임 · 화면 47곳: account, afterob, blessready, budget, budgetdash, cheongmo, cmbudget, cmday, cmresult, dresscompare, firstthree, guests, hallmap, hallmapall, hallpublic, homebless …"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. pp-more",1:"2. hm-ntall",2:"3. ivp-sample",3:"4. reg-src",4:"5. 기본"}},options:[0,1,2,3,4]}},render:e=>n("link",e.모양)},l={name:".planpill · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.planpill` · web-prototype/styles/base.css · 모양 1가지 · 84번 쓰임 · 화면 44곳: afterparty, bqgallery, care, cheongmo, cmbudget, cmday, cmresult, cmteamview, dayplan, diet, dietcheckin, dresscompare, dressmemo, dressresult, drtourlist, exedit …"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. on"}},options:[0]}},render:e=>n("planpill",e.모양)},B={name:".btn · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.btn` · web-prototype/styles/base.css · 모양 6가지 · 45번 쓰임 · 화면 68곳: care, carecheck, careresult, cmday, crewmember, dayplan, exedit, feedback, guests, hallpublic, parentshare, partner, repropsurvey, tododetail, webcm, webcrew …"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. on pc-cta",1:"2. ghost pc-cta",2:"3. au-apple",3:"4. au-kakao",4:"5. fu-add ghost sm",5:"6. sm"}},options:[0,1,2,3,4,5]}},render:e=>n("btn",e.모양)},A={name:".row2 · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.row2` · web-prototype/styles/base.css · 모양 3가지 · 34번 쓰임 · 화면 21곳: cmteam, cmteamview, hallmap, hallpublic, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, meetfamily, widgets, account, export, hallrecord, me …"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. 기본 · 시트",2:"3. fu-acts · 시트"}},options:[0,1,2]}},render:e=>n("row2",e.모양)},y={name:".ic-btn · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ic-btn` · web-prototype/styles/68_explore2.css · 모양 1가지 · 32번 쓰임 · 화면 1곳: exedit"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("ic-btn",e.모양)},g={name:".gobtn · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.gobtn` · web-prototype/styles/base.css · 모양 1가지 · 30번 쓰임 · 화면 12곳: duefirst, duelater, explore, home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner, start"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("gobtn",e.모양)},b={name:".dp-more · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.dp-more` · web-prototype/styles/64_flow.css · 모양 1가지 · 29번 쓰임 · 화면 1곳: dayplan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("dp-more",e.모양)},x={name:".km-pin · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.km-pin` · web-prototype/styles/64_flow.css · 모양 1가지 · 28번 쓰임 · 화면 1곳: hallmapall"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. pub"}},options:[0]}},render:e=>n("km-pin",e.모양)},_={name:".lf-go · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.lf-go` · web-prototype/modules/life.css · 모양 1가지 · 28번 쓰임 · 화면 8곳: childplan, homecap, investlog, moneyplan, moneyyear, okplan, payplan, yearplan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("lf-go",e.모양)},D={name:".cr-area · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.cr-area` · web-prototype/styles/96_care.css · 모양 1가지 · 26번 쓰임 · 화면 1곳: care"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("cr-area",e.모양)},h={name:".mfp-sec · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.mfp-sec` · web-prototype/styles/96_meetprep.css · 모양 2가지 · 20번 쓰임 · 화면 1곳: meetfamily"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. on"}},options:[0,1]}},render:e=>n("mfp-sec",e.모양)},w={name:".qn-topic · 오늘의 질문",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.qn-topic` · web-prototype/modules/qna.css · 모양 1가지 · 20번 쓰임 · 화면 1곳: qnahome"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("qn-topic",e.모양)},F={name:".qn-hcard · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.qn-hcard` · web-prototype/modules/blessgate.css · 모양 1가지 · 18번 쓰임 · 화면 9곳: home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner, qnahome"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. qn-memo"}},options:[0]}},render:e=>n("qn-hcard",e.모양)},f={name:".phasepill · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.phasepill` · web-prototype/styles/base.css · 모양 1가지 · 16번 쓰임 · 화면 8곳: home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("phasepill",e.모양)},T={name:".td-homelink · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.td-homelink` · web-prototype/styles/71_tasks.css · 모양 1가지 · 16번 쓰임 · 화면 8곳: home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("td-homelink",e.모양)},H={name:".bp-pill · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.bp-pill` · web-prototype/styles/97_blesspill.css · 모양 3가지 · 16번 쓰임 · 화면 1곳: bless"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. il",1:"2. wide",2:"3. 기본"}},options:[0,1,2]}},render:e=>n("bp-pill",e.모양)},k={name:".fh-cta · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.fh-cta` · web-prototype/styles/97_hero.css · 모양 2가지 · 15번 쓰임 · 화면 9곳: dresstour, halltype, house, invitation, moneytalk, cheongmo, cmresult, parentshare, after"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. dock-rest"}},options:[0,1]}},render:e=>n("fh-cta",e.모양)},v={name:".pc-tg · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pc-tg` · web-prototype/styles/72_prep.css · 모양 1가지 · 14번 쓰임 · 화면 1곳: prepcrew"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("pc-tg",e.모양)},q={name:".bh-adv · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.bh-adv` · web-prototype/styles/97_blesshome.css · 모양 1가지 · 14번 쓰임 · 화면 6곳: homebless, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("bh-adv",e.모양)},S={name:".hr-tog · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.hr-tog` · web-prototype/styles/20_explore.css · 모양 2가지 · 13번 쓰임 · 화면 7곳: care, cheongmo, cmresult, diet, widgets, familymap, parentshare"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. on"}},options:[0,1]}},render:e=>n("hr-tog",e.모양)},E={name:".st-gift · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.st-gift` · web-prototype/styles/00_start.css · 모양 1가지 · 12번 쓰임 · 화면 1곳: pgift"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("st-gift",e.모양)},P={name:".ic-cat · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ic-cat` · web-prototype/styles/62_invite.css · 모양 1가지 · 12번 쓰임 · 화면 1곳: invcount"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("ic-cat",e.모양)},K={name:".pd-tbtn · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pd-tbtn` · web-prototype/styles/96_pplan2.css · 모양 1가지 · 12번 쓰임 · 화면 1곳: pdetail"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("pd-tbtn",e.모양)},z={name:".dc-type · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.dc-type` · web-prototype/styles/30_decide.css · 모양 1가지 · 10번 쓰임 · 화면 1곳: propose"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("dc-type",e.모양)},I={name:".hm-more · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.hm-more` · web-prototype/styles/10_home.css · 모양 1가지 · 9번 쓰임 · 화면 1곳: checklist"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("hm-more",e.모양)},W={name:".pp-node · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pp-node` · web-prototype/styles/71_tasks.css · 모양 2가지 · 8번 쓰임 · 화면 1곳: psecretpartner"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. on"}},options:[0,1]}},render:e=>n("pp-node",e.모양)},O={name:".bd-quick · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.bd-quick` · web-prototype/styles/97_budgetdash.css · 모양 1가지 · 8번 쓰임 · 화면 4곳: bfbudget, bfbudget0, bfscore, budgetdash"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("bd-quick",e.모양)},R={name:".ge-add · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ge-add` · web-prototype/styles/97_guestevent.css · 모양 1가지 · 8번 쓰임 · 화면 1곳: wedevent"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("ge-add",e.모양)},U={name:".mn-add · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.mn-add` · web-prototype/modules/money.css · 모양 1가지 · 8번 쓰임 · 화면 1곳: moneyplan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("mn-add",e.모양)},j={name:".ex-add · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ex-add` · web-prototype/styles/20_explore.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: cmteam"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본 · 시트"}},options:[0]}},render:e=>n("ex-add",e.모양)},G={name:".gl-acts · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.gl-acts` · web-prototype/styles/62_invite.css · 모양 1가지 · 6번 쓰임 · 화면 3곳: dayplan, guests, tododetail"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("gl-acts",e.모양)},J={name:".md-more · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.md-more` · web-prototype/styles/70_modes.css · 모양 1가지 · 6번 쓰임 · 화면 3곳: duefirst, duelater, explore"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("md-more",e.모양)},L={name:".pr-strip · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pr-strip` · web-prototype/styles/96_prog.css · 모양 1가지 · 6번 쓰임 · 화면 3곳: duefirst, duelater, explore"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. ask"}},options:[0]}},render:e=>n("pr-strip",e.모양)},M={name:".cpa-txt · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.cpa-txt` · web-prototype/modules/carepath.css · 모양 1가지 · 5번 쓰임 · 화면 3곳: carecheck, carepath, careresult"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("cpa-txt",e.모양)},N={name:".dp-go · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.dp-go` · web-prototype/styles/62_invite.css · 모양 2가지 · 4번 쓰임 · 화면 1곳: dayplan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. off real",1:"2. 기본"}},options:[0,1]}},render:e=>n("dp-go",e.모양)},Q={name:".ivp-add · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ivp-add` · web-prototype/styles/64_flow.css · 모양 2가지 · 4번 쓰임 · 화면 1곳: invedit"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. wide"}},options:[0,1]}},render:e=>n("ivp-add",e.모양)},V={name:".pd-dt · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pd-dt` · web-prototype/styles/96_pdetail.css · 모양 1가지 · 4번 쓰임 · 화면 1곳: pdetail"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. empty pd-pick"}},options:[0]}},render:e=>n("pd-dt",e.모양)},X={name:".mn-mini · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.mn-mini` · web-prototype/modules/money.css · 모양 2가지 · 4번 쓰임 · 화면 2곳: payplan, moneyplan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. 기본 · 시트"}},options:[0,1]}},render:e=>n("mn-mini",e.모양)},Y={name:".qn-timerow · 오늘의 질문",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.qn-timerow` · web-prototype/modules/qna.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: qnahome, qnalog"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("qn-timerow",e.모양)},Z={name:".sendprev · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.sendprev` · web-prototype/styles/base.css · 모양 1가지 · 3번 쓰임 · 화면 3곳: dayplan, dressresult, parentshare"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본 · 시트"}},options:[0]}},render:e=>n("sendprev",e.모양)},$={name:".km-out · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.km-out` · web-prototype/styles/64_flow.css · 모양 2가지 · 3번 쓰임 · 화면 2곳: hallmap, cmbudget"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. 기본 · 시트"}},options:[0,1]}},render:e=>n("km-out",e.모양)},ee={name:".fu-pill · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.fu-pill` · web-prototype/modules/future.css · 모양 2가지 · 3번 쓰임 · 화면 2곳: okplan, yeardetail"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. 기본 · 시트"}},options:[0,1]}},render:e=>n("fu-pill",e.모양)},ne={name:".hm-nt · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.hm-nt` · web-prototype/styles/10_home.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: notif"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. new"}},options:[0]}},render:e=>n("hm-nt",e.모양)},se={name:".ex-acts · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ex-acts` · web-prototype/styles/20_explore.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: photobrief"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. pz-out"}},options:[0]}},render:e=>n("ex-acts",e.모양)},re={name:".me-name · 내 정보",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.me-name` · web-prototype/styles/50_me.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: me"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("me-name",e.모양)},oe={name:".wb-no · 받는 사람 화면",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.wb-no` · web-prototype/styles/60_web.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webcm"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("wb-no",e.모양)},te={name:".wi-acc · 받는 사람 화면",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.wi-acc` · web-prototype/styles/60_web.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webinv"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("wi-acc",e.모양)},ae={name:".wi-btns · 받는 사람 화면",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.wi-btns` · web-prototype/styles/60_web.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webinv"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("wi-btns",e.모양)},ue={name:".wi-send · 받는 사람 화면",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.wi-send` · web-prototype/styles/60_web.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webinv"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("wi-send",e.모양)},pe={name:".gl-cat · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.gl-cat` · web-prototype/styles/62_invite.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: guests"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. on"}},options:[0]}},render:e=>n("gl-cat",e.모양)},ce={name:".dp-add · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.dp-add` · web-prototype/styles/64_flow.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: dayplan"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("dp-add",e.모양)},Ce={name:".rs-all · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.rs-all` · web-prototype/styles/65_more.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: resellpost"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("rs-all",e.모양)},de={name:".pp-next · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pp-next` · web-prototype/styles/71_tasks.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: psecretpartner"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("pp-next",e.모양)},ie={name:".pp-nx · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pp-nx` · web-prototype/styles/71_tasks.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: psecretpartner"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. now"}},options:[0]}},render:e=>n("pp-nx",e.모양)},me={name:".td-savebar · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.td-savebar` · web-prototype/styles/71_tasks.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: tododetail"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. dock-rest"}},options:[0]}},render:e=>n("td-savebar",e.모양)},le={name:".cm2-newbtn · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.cm2-newbtn` · web-prototype/styles/74_cheongmo.css · 모양 1가지 · 2번 쓰임 · 화면 2곳: cheongmo, cmresult"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("cm2-newbtn",e.모양)},Be={name:".hd-fabpad · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.hd-fabpad` · web-prototype/styles/76_desk.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: explore"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("hd-fabpad",e.모양)},Ae={name:".pv-links · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pv-links` · web-prototype/styles/81_halltype.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: hallpublic"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("pv-links",e.모양)},ye={name:".fm-acts · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.fm-acts` · web-prototype/styles/96_family.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: familymap"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("fm-acts",e.모양)},ge={name:".pc-next · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pc-next` · web-prototype/styles/96_pace.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: report"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("pc-next",e.모양)},be={name:".hc-txt · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.hc-txt` · web-prototype/styles/97_hallcall.css · 모양 1가지 · 2번 쓰임 · 화면 2곳: mycrew, wmperf"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본 · 시트"}},options:[0]}},render:e=>n("hc-txt",e.모양)},xe={name:".hm-links · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.hm-links` · web-prototype/styles/97_herobg.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: home"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("hm-links",e.모양)},_e={name:".mi-btns · 받는 사람 화면",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.mi-btns` · web-prototype/styles/97_meetinvite.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webmeetinv"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("mi-btns",e.모양)},De={name:".pg-add · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pg-add` · web-prototype/styles/97_meetinvite.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: meetinvite"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("pg-add",e.모양)},he={name:".ra-datebtn · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ra-datebtn` · web-prototype/styles/97_rapport.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: rapport"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("ra-datebtn",e.모양)},we={name:".rq-acts · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.rq-acts` · web-prototype/styles/97_rapport2.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: rapportres"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("rq-acts",e.모양)},Fe={name:".cc-add · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.cc-add` · web-prototype/modules/contractcheck.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: contractcheck"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("cc-add",e.모양)},fe={name:".cc-how · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.cc-how` · web-prototype/modules/contractcheck.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: contractcheck"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("cc-how",e.모양)},Te={name:".ps-quick · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ps-quick` · web-prototype/modules/posescene.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: photog"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("ps-quick",e.모양)},He={name:".psw-mid · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.psw-mid` · web-prototype/modules/progswipe.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: progswipe"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("psw-mid",e.모양)},ke={name:".qn-more · 오늘의 질문",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.qn-more` · web-prototype/modules/qna.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: qnahome"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("qn-more",e.모양)},ve={name:".clc-next · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.clc-next` · web-prototype/styles/96_cal.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: checklist"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>n("clc-next",e.모양)},Ie=["PlanPill","Default","Hierarchy","Sizes","WithIcon","Disabled","TextButton","H_bqg_btn","H_bqg_mixbtn","H_st_shop","H_link","H_planpill","H_btn","H_row2","H_ic_btn","H_gobtn","H_dp_more","H_km_pin","H_lf_go","H_cr_area","H_mfp_sec","H_qn_topic","H_qn_hcard","H_phasepill","H_td_homelink","H_bp_pill","H_fh_cta","H_pc_tg","H_bh_adv","H_hr_tog","H_st_gift","H_ic_cat","H_pd_tbtn","H_dc_type","H_hm_more","H_pp_node","H_bd_quick","H_ge_add","H_mn_add","H_ex_add","H_gl_acts","H_md_more","H_pr_strip","H_cpa_txt","H_dp_go","H_ivp_add","H_pd_dt","H_mn_mini","H_qn_timerow","H_sendprev","H_km_out","H_fu_pill","H_hm_nt","H_ex_acts","H_me_name","H_wb_no","H_wi_acc","H_wi_btns","H_wi_send","H_gl_cat","H_dp_add","H_rs_all","H_pp_next","H_pp_nx","H_td_savebar","H_cm2_newbtn","H_hd_fabpad","H_pv_links","H_fm_acts","H_pc_next","H_hc_txt","H_hm_links","H_mi_btns","H_pg_add","H_ra_datebtn","H_rq_acts","H_cc_add","H_cc_how","H_ps_quick","H_psw_mid","H_qn_more","H_clc_next"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"K.PlanPill",...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"K.Default",...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"K.Hierarchy",...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"K.Sizes",...a.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"K.WithIcon",...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"K.Disabled",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"K.TextButton",...c.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: ".bqg-btn · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.bqg-btn\` · web-prototype/styles/96_bqgallery.css · 모양 1가지 · 200번 쓰임 · 화면 1곳: bqgallery"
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
  render: a => renderComp("bqg-btn", a.모양)
}`,...C.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: ".bqg-mixbtn · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.bqg-mixbtn\` · web-prototype/styles/96_bqgallery.css · 모양 1가지 · 200번 쓰임 · 화면 1곳: bqgallery"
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
  render: a => renderComp("bqg-mixbtn", a.모양)
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: ".st-shop · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.st-shop\` · web-prototype/styles/00_start.css · 모양 6가지 · 179번 쓰임 · 화면 16곳: farguests, hall, hallcompare, hallpref, hallrecord, halltour, rapport, wedeventone, wedmood, blessready, reprop, repropsurvey, blessside, wmlist, wmood, pdetail"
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
          "1": "2. wm-mood",
          "2": "3. 기본",
          "3": "4. br-o on",
          "4": "5. br-o",
          "5": "6. fg-mode"
        }
      },
      options: [0, 1, 2, 3, 4, 5]
    }
  },
  render: a => renderComp("st-shop", a.모양)
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: ".link · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.link\` · web-prototype/styles/base.css · 모양 5가지 · 112번 쓰임 · 화면 47곳: account, afterob, blessready, budget, budgetdash, cheongmo, cmbudget, cmday, cmresult, dresscompare, firstthree, guests, hallmap, hallmapall, hallpublic, homebless …"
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
          "0": "1. pp-more",
          "1": "2. hm-ntall",
          "2": "3. ivp-sample",
          "3": "4. reg-src",
          "4": "5. 기본"
        }
      },
      options: [0, 1, 2, 3, 4]
    }
  },
  render: a => renderComp("link", a.모양)
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: ".planpill · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.planpill\` · web-prototype/styles/base.css · 모양 1가지 · 84번 쓰임 · 화면 44곳: afterparty, bqgallery, care, cheongmo, cmbudget, cmday, cmresult, cmteamview, dayplan, diet, dietcheckin, dresscompare, dressmemo, dressresult, drtourlist, exedit …"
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
          "0": "1. on"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("planpill", a.모양)
}`,...l.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: ".btn · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.btn\` · web-prototype/styles/base.css · 모양 6가지 · 45번 쓰임 · 화면 68곳: care, carecheck, careresult, cmday, crewmember, dayplan, exedit, feedback, guests, hallpublic, parentshare, partner, repropsurvey, tododetail, webcm, webcrew …"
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
          "0": "1. on pc-cta",
          "1": "2. ghost pc-cta",
          "2": "3. au-apple",
          "3": "4. au-kakao",
          "4": "5. fu-add ghost sm",
          "5": "6. sm"
        }
      },
      options: [0, 1, 2, 3, 4, 5]
    }
  },
  render: a => renderComp("btn", a.모양)
}`,...B.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: ".row2 · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.row2\` · web-prototype/styles/base.css · 모양 3가지 · 34번 쓰임 · 화면 21곳: cmteam, cmteamview, hallmap, hallpublic, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, meetfamily, widgets, account, export, hallrecord, me …"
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
          "1": "2. 기본 · 시트",
          "2": "3. fu-acts · 시트"
        }
      },
      options: [0, 1, 2]
    }
  },
  render: a => renderComp("row2", a.모양)
}`,...A.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: ".ic-btn · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ic-btn\` · web-prototype/styles/68_explore2.css · 모양 1가지 · 32번 쓰임 · 화면 1곳: exedit"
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
  render: a => renderComp("ic-btn", a.모양)
}`,...y.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: ".gobtn · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.gobtn\` · web-prototype/styles/base.css · 모양 1가지 · 30번 쓰임 · 화면 12곳: duefirst, duelater, explore, home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner, start"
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
  render: a => renderComp("gobtn", a.모양)
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: ".dp-more · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.dp-more\` · web-prototype/styles/64_flow.css · 모양 1가지 · 29번 쓰임 · 화면 1곳: dayplan"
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
  render: a => renderComp("dp-more", a.모양)
}`,...b.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: ".km-pin · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.km-pin\` · web-prototype/styles/64_flow.css · 모양 1가지 · 28번 쓰임 · 화면 1곳: hallmapall"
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
          "0": "1. pub"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("km-pin", a.모양)
}`,...x.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: ".lf-go · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.lf-go\` · web-prototype/modules/life.css · 모양 1가지 · 28번 쓰임 · 화면 8곳: childplan, homecap, investlog, moneyplan, moneyyear, okplan, payplan, yearplan"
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
  render: a => renderComp("lf-go", a.모양)
}`,..._.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: ".cr-area · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.cr-area\` · web-prototype/styles/96_care.css · 모양 1가지 · 26번 쓰임 · 화면 1곳: care"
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
  render: a => renderComp("cr-area", a.모양)
}`,...D.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: ".mfp-sec · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.mfp-sec\` · web-prototype/styles/96_meetprep.css · 모양 2가지 · 20번 쓰임 · 화면 1곳: meetfamily"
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
  render: a => renderComp("mfp-sec", a.모양)
}`,...h.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: ".qn-hcard · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.qn-hcard\` · web-prototype/modules/blessgate.css · 모양 1가지 · 18번 쓰임 · 화면 9곳: home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner, qnahome"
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
          "0": "1. qn-memo"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("qn-hcard", a.모양)
}`,...F.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: ".phasepill · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.phasepill\` · web-prototype/styles/base.css · 모양 1가지 · 16번 쓰임 · 화면 8곳: home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner"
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
  render: a => renderComp("phasepill", a.모양)
}`,...f.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: ".td-homelink · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.td-homelink\` · web-prototype/styles/71_tasks.css · 모양 1가지 · 16번 쓰임 · 화면 8곳: home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner"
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
  render: a => renderComp("td-homelink", a.모양)
}`,...T.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: ".bp-pill · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.bp-pill\` · web-prototype/styles/97_blesspill.css · 모양 3가지 · 16번 쓰임 · 화면 1곳: bless"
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
          "0": "1. il",
          "1": "2. wide",
          "2": "3. 기본"
        }
      },
      options: [0, 1, 2]
    }
  },
  render: a => renderComp("bp-pill", a.모양)
}`,...H.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: ".fh-cta · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.fh-cta\` · web-prototype/styles/97_hero.css · 모양 2가지 · 15번 쓰임 · 화면 9곳: dresstour, halltype, house, invitation, moneytalk, cheongmo, cmresult, parentshare, after"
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
          "1": "2. dock-rest"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("fh-cta", a.모양)
}`,...k.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: ".pc-tg · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pc-tg\` · web-prototype/styles/72_prep.css · 모양 1가지 · 14번 쓰임 · 화면 1곳: prepcrew"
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
  render: a => renderComp("pc-tg", a.모양)
}`,...v.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: ".bh-adv · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.bh-adv\` · web-prototype/styles/97_blesshome.css · 모양 1가지 · 14번 쓰임 · 화면 6곳: homebless, homeinvapp, homeinvask, homeinvother, homeinvsent, psecretpartner"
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
  render: a => renderComp("bh-adv", a.모양)
}`,...q.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: ".hr-tog · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hr-tog\` · web-prototype/styles/20_explore.css · 모양 2가지 · 13번 쓰임 · 화면 7곳: care, cheongmo, cmresult, diet, widgets, familymap, parentshare"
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
  render: a => renderComp("hr-tog", a.모양)
}`,...S.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: ".st-gift · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.st-gift\` · web-prototype/styles/00_start.css · 모양 1가지 · 12번 쓰임 · 화면 1곳: pgift"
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
  render: a => renderComp("st-gift", a.모양)
}`,...E.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: ".ic-cat · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ic-cat\` · web-prototype/styles/62_invite.css · 모양 1가지 · 12번 쓰임 · 화면 1곳: invcount"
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
  render: a => renderComp("ic-cat", a.모양)
}`,...P.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: ".pd-tbtn · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pd-tbtn\` · web-prototype/styles/96_pplan2.css · 모양 1가지 · 12번 쓰임 · 화면 1곳: pdetail"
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
  render: a => renderComp("pd-tbtn", a.모양)
}`,...K.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: ".dc-type · 결정함",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.dc-type\` · web-prototype/styles/30_decide.css · 모양 1가지 · 10번 쓰임 · 화면 1곳: propose"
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
  render: a => renderComp("dc-type", a.모양)
}`,...z.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: ".hm-more · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hm-more\` · web-prototype/styles/10_home.css · 모양 1가지 · 9번 쓰임 · 화면 1곳: checklist"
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
  render: a => renderComp("hm-more", a.모양)
}`,...I.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: ".pp-node · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pp-node\` · web-prototype/styles/71_tasks.css · 모양 2가지 · 8번 쓰임 · 화면 1곳: psecretpartner"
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
  render: a => renderComp("pp-node", a.모양)
}`,...W.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: ".bd-quick · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.bd-quick\` · web-prototype/styles/97_budgetdash.css · 모양 1가지 · 8번 쓰임 · 화면 4곳: bfbudget, bfbudget0, bfscore, budgetdash"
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
  render: a => renderComp("bd-quick", a.모양)
}`,...O.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: ".ge-add · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ge-add\` · web-prototype/styles/97_guestevent.css · 모양 1가지 · 8번 쓰임 · 화면 1곳: wedevent"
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
  render: a => renderComp("ge-add", a.모양)
}`,...R.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: ".mn-add · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.mn-add\` · web-prototype/modules/money.css · 모양 1가지 · 8번 쓰임 · 화면 1곳: moneyplan"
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
  render: a => renderComp("mn-add", a.모양)
}`,...U.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: ".ex-add · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ex-add\` · web-prototype/styles/20_explore.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: cmteam"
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
  render: a => renderComp("ex-add", a.모양)
}`,...j.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: ".gl-acts · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.gl-acts\` · web-prototype/styles/62_invite.css · 모양 1가지 · 6번 쓰임 · 화면 3곳: dayplan, guests, tododetail"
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
  render: a => renderComp("gl-acts", a.모양)
}`,...G.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: ".md-more · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.md-more\` · web-prototype/styles/70_modes.css · 모양 1가지 · 6번 쓰임 · 화면 3곳: duefirst, duelater, explore"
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
  render: a => renderComp("md-more", a.모양)
}`,...J.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: ".pr-strip · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pr-strip\` · web-prototype/styles/96_prog.css · 모양 1가지 · 6번 쓰임 · 화면 3곳: duefirst, duelater, explore"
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
          "0": "1. ask"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("pr-strip", a.모양)
}`,...L.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: ".cpa-txt · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.cpa-txt\` · web-prototype/modules/carepath.css · 모양 1가지 · 5번 쓰임 · 화면 3곳: carecheck, carepath, careresult"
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
  render: a => renderComp("cpa-txt", a.모양)
}`,...M.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: ".dp-go · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.dp-go\` · web-prototype/styles/62_invite.css · 모양 2가지 · 4번 쓰임 · 화면 1곳: dayplan"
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
          "0": "1. off real",
          "1": "2. 기본"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("dp-go", a.모양)
}`,...N.parameters?.docs?.source}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: ".mn-mini · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.mn-mini\` · web-prototype/modules/money.css · 모양 2가지 · 4번 쓰임 · 화면 2곳: payplan, moneyplan"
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
  render: a => renderComp("mn-mini", a.모양)
}`,...X.parameters?.docs?.source}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: ".qn-timerow · 오늘의 질문",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.qn-timerow\` · web-prototype/modules/qna.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: qnahome, qnalog"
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
  render: a => renderComp("qn-timerow", a.모양)
}`,...Y.parameters?.docs?.source}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: ".sendprev · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.sendprev\` · web-prototype/styles/base.css · 모양 1가지 · 3번 쓰임 · 화면 3곳: dayplan, dressresult, parentshare"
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
  render: a => renderComp("sendprev", a.모양)
}`,...Z.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: ".km-out · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.km-out\` · web-prototype/styles/64_flow.css · 모양 2가지 · 3번 쓰임 · 화면 2곳: hallmap, cmbudget"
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
  render: a => renderComp("km-out", a.모양)
}`,...$.parameters?.docs?.source}}};ee.parameters={...ee.parameters,docs:{...ee.parameters?.docs,source:{originalSource:`{
  name: ".fu-pill · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.fu-pill\` · web-prototype/modules/future.css · 모양 2가지 · 3번 쓰임 · 화면 2곳: okplan, yeardetail"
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
  render: a => renderComp("fu-pill", a.모양)
}`,...ee.parameters?.docs?.source}}};ne.parameters={...ne.parameters,docs:{...ne.parameters?.docs,source:{originalSource:`{
  name: ".hm-nt · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hm-nt\` · web-prototype/styles/10_home.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: notif"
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
          "0": "1. new"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("hm-nt", a.모양)
}`,...ne.parameters?.docs?.source}}};se.parameters={...se.parameters,docs:{...se.parameters?.docs,source:{originalSource:`{
  name: ".ex-acts · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ex-acts\` · web-prototype/styles/20_explore.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: photobrief"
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
          "0": "1. pz-out"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("ex-acts", a.모양)
}`,...se.parameters?.docs?.source}}};re.parameters={...re.parameters,docs:{...re.parameters?.docs,source:{originalSource:`{
  name: ".me-name · 내 정보",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.me-name\` · web-prototype/styles/50_me.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: me"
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
  render: a => renderComp("me-name", a.모양)
}`,...re.parameters?.docs?.source}}};oe.parameters={...oe.parameters,docs:{...oe.parameters?.docs,source:{originalSource:`{
  name: ".wb-no · 받는 사람 화면",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.wb-no\` · web-prototype/styles/60_web.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webcm"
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
  render: a => renderComp("wb-no", a.모양)
}`,...oe.parameters?.docs?.source}}};te.parameters={...te.parameters,docs:{...te.parameters?.docs,source:{originalSource:`{
  name: ".wi-acc · 받는 사람 화면",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.wi-acc\` · web-prototype/styles/60_web.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webinv"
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
  render: a => renderComp("wi-acc", a.모양)
}`,...te.parameters?.docs?.source}}};ae.parameters={...ae.parameters,docs:{...ae.parameters?.docs,source:{originalSource:`{
  name: ".wi-btns · 받는 사람 화면",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.wi-btns\` · web-prototype/styles/60_web.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webinv"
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
  render: a => renderComp("wi-btns", a.모양)
}`,...ae.parameters?.docs?.source}}};ue.parameters={...ue.parameters,docs:{...ue.parameters?.docs,source:{originalSource:`{
  name: ".wi-send · 받는 사람 화면",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.wi-send\` · web-prototype/styles/60_web.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webinv"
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
  render: a => renderComp("wi-send", a.모양)
}`,...ue.parameters?.docs?.source}}};pe.parameters={...pe.parameters,docs:{...pe.parameters?.docs,source:{originalSource:`{
  name: ".gl-cat · 결정함",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.gl-cat\` · web-prototype/styles/62_invite.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: guests"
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
          "0": "1. on"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("gl-cat", a.모양)
}`,...pe.parameters?.docs?.source}}};ce.parameters={...ce.parameters,docs:{...ce.parameters?.docs,source:{originalSource:`{
  name: ".dp-add · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.dp-add\` · web-prototype/styles/64_flow.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: dayplan"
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
  render: a => renderComp("dp-add", a.모양)
}`,...ce.parameters?.docs?.source}}};Ce.parameters={...Ce.parameters,docs:{...Ce.parameters?.docs,source:{originalSource:`{
  name: ".rs-all · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.rs-all\` · web-prototype/styles/65_more.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: resellpost"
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
  render: a => renderComp("rs-all", a.모양)
}`,...Ce.parameters?.docs?.source}}};de.parameters={...de.parameters,docs:{...de.parameters?.docs,source:{originalSource:`{
  name: ".pp-next · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pp-next\` · web-prototype/styles/71_tasks.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: psecretpartner"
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
  render: a => renderComp("pp-next", a.모양)
}`,...de.parameters?.docs?.source}}};ie.parameters={...ie.parameters,docs:{...ie.parameters?.docs,source:{originalSource:`{
  name: ".pp-nx · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pp-nx\` · web-prototype/styles/71_tasks.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: psecretpartner"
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
          "0": "1. now"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("pp-nx", a.모양)
}`,...ie.parameters?.docs?.source}}};me.parameters={...me.parameters,docs:{...me.parameters?.docs,source:{originalSource:`{
  name: ".td-savebar · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.td-savebar\` · web-prototype/styles/71_tasks.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: tododetail"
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
          "0": "1. dock-rest"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("td-savebar", a.모양)
}`,...me.parameters?.docs?.source}}};le.parameters={...le.parameters,docs:{...le.parameters?.docs,source:{originalSource:`{
  name: ".cm2-newbtn · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.cm2-newbtn\` · web-prototype/styles/74_cheongmo.css · 모양 1가지 · 2번 쓰임 · 화면 2곳: cheongmo, cmresult"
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
  render: a => renderComp("cm2-newbtn", a.모양)
}`,...le.parameters?.docs?.source}}};Be.parameters={...Be.parameters,docs:{...Be.parameters?.docs,source:{originalSource:`{
  name: ".hd-fabpad · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hd-fabpad\` · web-prototype/styles/76_desk.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: explore"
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
  render: a => renderComp("hd-fabpad", a.모양)
}`,...Be.parameters?.docs?.source}}};Ae.parameters={...Ae.parameters,docs:{...Ae.parameters?.docs,source:{originalSource:`{
  name: ".pv-links · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pv-links\` · web-prototype/styles/81_halltype.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: hallpublic"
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
  render: a => renderComp("pv-links", a.모양)
}`,...Ae.parameters?.docs?.source}}};ye.parameters={...ye.parameters,docs:{...ye.parameters?.docs,source:{originalSource:`{
  name: ".fm-acts · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.fm-acts\` · web-prototype/styles/96_family.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: familymap"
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
  render: a => renderComp("fm-acts", a.모양)
}`,...ye.parameters?.docs?.source}}};ge.parameters={...ge.parameters,docs:{...ge.parameters?.docs,source:{originalSource:`{
  name: ".pc-next · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pc-next\` · web-prototype/styles/96_pace.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: report"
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
  render: a => renderComp("pc-next", a.모양)
}`,...ge.parameters?.docs?.source}}};be.parameters={...be.parameters,docs:{...be.parameters?.docs,source:{originalSource:`{
  name: ".hc-txt · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hc-txt\` · web-prototype/styles/97_hallcall.css · 모양 1가지 · 2번 쓰임 · 화면 2곳: mycrew, wmperf"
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
  render: a => renderComp("hc-txt", a.모양)
}`,...be.parameters?.docs?.source}}};xe.parameters={...xe.parameters,docs:{...xe.parameters?.docs,source:{originalSource:`{
  name: ".hm-links · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hm-links\` · web-prototype/styles/97_herobg.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: home"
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
  render: a => renderComp("hm-links", a.모양)
}`,...xe.parameters?.docs?.source}}};_e.parameters={..._e.parameters,docs:{..._e.parameters?.docs,source:{originalSource:`{
  name: ".mi-btns · 받는 사람 화면",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.mi-btns\` · web-prototype/styles/97_meetinvite.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webmeetinv"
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
  render: a => renderComp("mi-btns", a.모양)
}`,..._e.parameters?.docs?.source}}};De.parameters={...De.parameters,docs:{...De.parameters?.docs,source:{originalSource:`{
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
}`,...De.parameters?.docs?.source}}};he.parameters={...he.parameters,docs:{...he.parameters?.docs,source:{originalSource:`{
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
}`,...he.parameters?.docs?.source}}};we.parameters={...we.parameters,docs:{...we.parameters?.docs,source:{originalSource:`{
  name: ".rq-acts · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.rq-acts\` · web-prototype/styles/97_rapport2.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: rapportres"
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
  render: a => renderComp("rq-acts", a.모양)
}`,...we.parameters?.docs?.source}}};Fe.parameters={...Fe.parameters,docs:{...Fe.parameters?.docs,source:{originalSource:`{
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
}`,...Fe.parameters?.docs?.source}}};fe.parameters={...fe.parameters,docs:{...fe.parameters?.docs,source:{originalSource:`{
  name: ".cc-how · 결정함",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.cc-how\` · web-prototype/modules/contractcheck.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: contractcheck"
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
  render: a => renderComp("cc-how", a.모양)
}`,...fe.parameters?.docs?.source}}};Te.parameters={...Te.parameters,docs:{...Te.parameters?.docs,source:{originalSource:`{
  name: ".ps-quick · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ps-quick\` · web-prototype/modules/posescene.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: photog"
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
  render: a => renderComp("ps-quick", a.모양)
}`,...Te.parameters?.docs?.source}}};He.parameters={...He.parameters,docs:{...He.parameters?.docs,source:{originalSource:`{
  name: ".psw-mid · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.psw-mid\` · web-prototype/modules/progswipe.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: progswipe"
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
  render: a => renderComp("psw-mid", a.모양)
}`,...He.parameters?.docs?.source}}};ke.parameters={...ke.parameters,docs:{...ke.parameters?.docs,source:{originalSource:`{
  name: ".qn-more · 오늘의 질문",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.qn-more\` · web-prototype/modules/qna.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: qnahome"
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
  render: a => renderComp("qn-more", a.모양)
}`,...ke.parameters?.docs?.source}}};ve.parameters={...ve.parameters,docs:{...ve.parameters?.docs,source:{originalSource:`{
  name: ".clc-next · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.clc-next\` · web-prototype/styles/96_cal.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: checklist"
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
  render: a => renderComp("clc-next", a.모양)
}`,...ve.parameters?.docs?.source}}};export{o as Default,p as Disabled,O as H_bd_quick,q as H_bh_adv,H as H_bp_pill,C as H_bqg_btn,d as H_bqg_mixbtn,B as H_btn,Fe as H_cc_add,fe as H_cc_how,ve as H_clc_next,le as H_cm2_newbtn,M as H_cpa_txt,D as H_cr_area,z as H_dc_type,ce as H_dp_add,N as H_dp_go,b as H_dp_more,se as H_ex_acts,j as H_ex_add,k as H_fh_cta,ye as H_fm_acts,ee as H_fu_pill,R as H_ge_add,G as H_gl_acts,pe as H_gl_cat,g as H_gobtn,be as H_hc_txt,Be as H_hd_fabpad,xe as H_hm_links,I as H_hm_more,ne as H_hm_nt,S as H_hr_tog,y as H_ic_btn,P as H_ic_cat,Q as H_ivp_add,$ as H_km_out,x as H_km_pin,_ as H_lf_go,m as H_link,J as H_md_more,re as H_me_name,h as H_mfp_sec,_e as H_mi_btns,U as H_mn_add,X as H_mn_mini,ge as H_pc_next,v as H_pc_tg,V as H_pd_dt,K as H_pd_tbtn,De as H_pg_add,f as H_phasepill,l as H_planpill,de as H_pp_next,W as H_pp_node,ie as H_pp_nx,L as H_pr_strip,Te as H_ps_quick,He as H_psw_mid,Ae as H_pv_links,F as H_qn_hcard,ke as H_qn_more,Y as H_qn_timerow,w as H_qn_topic,he as H_ra_datebtn,A as H_row2,we as H_rq_acts,Ce as H_rs_all,Z as H_sendprev,E as H_st_gift,i as H_st_shop,T as H_td_homelink,me as H_td_savebar,oe as H_wb_no,te as H_wi_acc,ae as H_wi_btns,ue as H_wi_send,t as Hierarchy,r as PlanPill,a as Sizes,c as TextButton,u as WithIcon,Ie as __namedExportsOrder,ze as default};
