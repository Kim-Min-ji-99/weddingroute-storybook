import"./curated-C7DoEm73.js";import{renderComp as s}from"./catalog-6hMZs7u2.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-YNRWRNiS.js";const se={title:"Components/OptionList",tags:["autodocs"],parameters:{docs:{description:{component:"**선택지** — 질문의 답을 카드 · 줄로 고르는 목록이에요(라디오처럼 하나, 또는 여러 개).\n\n**쓰는 규칙**\n\n- 고른 것은 검정 테두리\n- 답을 고르면 다음 질문으로 저절로 넘어가요(autoNext)\n\n### 시안에서 모은 같은 종류 · 49개\n\n왼쪽 목록에서 하나씩 열어 '모양' 컨트롤로 변형을 봐요.\n\n| 클래스 | 화면 묶음 | 쓰인 횟수 | 모양 | 원본 |\n|---|---|---|---|---|\n| `.ex-pick` | 탐색 | 116 | 6 | `20_explore.css` |\n| `.gp-o` | 탐색 | 96 | 1 | `97_giftplan.css` |\n| `.me-pk` | 내 정보 | 64 | 5 | `50_me.css` |\n| `.pz-opt` | 탐색 | 54 | 2 | `96_pose.css` |\n| `.bf-vals` | 탐색 | 50 | 1 | `97_budgetfit.css` |\n| `.pb-opt` | 탐색 | 38 | 1 | `96_pbudget.css` |\n| `.st-o` | 그 밖 | 32 | 1 | `00_start.css` |\n| `.gp-opts` | 탐색 | 24 | 1 | `97_giftplan.css` |\n| `.bp-opt` | 탐색 | 20 | 2 | `63_start_plan.css` |\n| `.mfp-sec` | 탐색 | 20 | 2 | `96_meetprep.css` |\n| `.ex-opts` | 탐색 | 18 | 3 | `20_explore.css` |\n| `.lq-opt` | 탐색 | 18 | 1 | `27_rhythm.css` |\n| `.br-opts` | 탐색 | 13 | 2 | `97_blessready.css` |\n| `.ic-cat` | 탐색 | 12 | 1 | `62_invite.css` |\n| `.c2-pick` | 탐색 | 12 | 2 | `96_care2.css` |\n| `.sit` | 내 정보 | 10 | 2 | `base.css` |\n| `.st-opt3` | 그 밖 | 10 | 2 | `00_start.css` |\n| `.dc-type` | 결정함 | 10 | 1 | `30_decide.css` |\n| `.st-pick` | 그 밖 | 8 | 1 | `00_start.css` |\n| `.wb-pick` | 받는 사람 화면 | 8 | 1 | `60_web.css` |\n| `.pz-opts` | 탐색 | 8 | 2 | `96_pose.css` |\n| `.opt` | 그 밖 | 6 | 1 | `base.css` |\n| `.hs-opt` | 탐색 | 6 | 1 | `26_house.css` |\n| `.lq-opts` | 탐색 | 6 | 1 | `27_rhythm.css` |\n| `.hp-opt` | 탐색 | 6 | 1 | `96_hallpublic2.css` |\n| `.qa-opt` | 오늘의 질문 | 6 | 1 | `modules/qna.css` |\n| `.c2-picks` | 탐색 | 4 | 1 | `96_care2.css` |\n| `.fg-pick` | 탐색 | 4 | 1 | `96_farguests.css` |\n| `.wm-moods` | 탐색 | 4 | 1 | `96_music.css` |\n| `.wm-roles` | 탐색 | 4 | 1 | `96_music.css` |\n| `.sendopt` | 탐색 | 2 | 2 | `base.css` |\n| `.hs-opts` | 탐색 | 2 | 1 | `26_house.css` |\n| `.dc-opt` | 결정함 | 2 | 1 | `30_decide.css` |\n| `.dc-types` | 결정함 | 2 | 1 | `30_decide.css` |\n| `.wb-no` | 받는 사람 화면 | 2 | 1 | `60_web.css` |\n| `.hf-opt` | 탐색 | 2 | 1 | `96_hallflow.css` |\n| `.hp-opts` | 탐색 | 2 | 1 | `96_hallpref.css` |\n| `.mfp-colors` | 탐색 | 2 | 1 | `96_meetprep.css` |\n| `.mfp-secs` | 탐색 | 2 | 1 | `96_meetprep.css` |\n| `.pb-opts` | 탐색 | 2 | 1 | `96_pbudget.css` |\n| `.bf-levs` | 탐색 | 2 | 1 | `97_budgetfit.css` |\n| `.bw-pk` | 탐색 | 2 | 1 | `97_budgetwho.css` |\n| `.rq-ans` | 탐색 | 2 | 1 | `97_rapport2.css` |\n| `.cc-kinds` | 결정함 | 2 | 1 | `modules/contractcheck.css` |\n| `.psw-o` | 탐색 | 2 | 1 | `modules/progswipe.css` |\n| `.qa-opts` | 오늘의 질문 | 2 | 1 | `modules/qna.css` |\n| `.dc-opts` | 결정함 | 1 | 1 | `30_decide.css` |\n| `.br-ans` | 탐색 | 1 | 1 | `97_blessready.css` |\n| `.ge-pick` | 탐색 | 1 | 1 | `97_guestevent.css` |"}}}},n={name:"Default · .ex-pick",parameters:{frame:"none",docs:{description:{story:"`.ex-pick` · web-prototype/styles/20_explore.css · 모양 6가지 · 116번 쓰임 · 화면 7곳: dress, honeymoon, dressmemo, dressresult, photog, photogfind, bouquet"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. ex-sty",1:"2. ex-dress",2:"3. 기본",3:"4. ex-mood ex-sty",4:"5. ex-mood ex-sty on",5:"6. ex-opt"}},options:[0,1,2,3,4,5]}},render:e=>s("ex-pick",e.모양)},o={name:".gp-o · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.gp-o` · web-prototype/styles/97_giftplan.css · 모양 1가지 · 96번 쓰임 · 화면 2곳: giftplan, giftplan0"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("gp-o",e.모양)},r={name:".me-pk · 내 정보",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.me-pk` · web-prototype/styles/50_me.css · 모양 5가지 · 64번 쓰임 · 화면 3곳: feedback, registry, mymode"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. me-el",1:"2. me-el on",2:"3. me-mode",3:"4. me-mode on",4:"5. 기본"}},options:[0,1,2,3,4]}},render:e=>s("me-pk",e.모양)},t={name:".pz-opt · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pz-opt` · web-prototype/styles/96_pose.css · 모양 2가지 · 54번 쓰임 · 화면 3곳: hairstyle, makeup, photog"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. bk-img"}},options:[0,1]}},render:e=>s("pz-opt",e.모양)},u={name:".bf-vals · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.bf-vals` · web-prototype/styles/97_budgetfit.css · 모양 1가지 · 50번 쓰임 · 화면 5곳: valueduo, valuelock, valueprio, valuesolo, valuewait"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("bf-vals",e.모양)},a={name:".pb-opt · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pb-opt` · web-prototype/styles/96_pbudget.css · 모양 1가지 · 38번 쓰임 · 화면 4곳: pplanopt, pyebaek, pyebaekplan, pyebaekreport"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("pb-opt",e.모양)},p={name:".st-o · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.st-o` · web-prototype/styles/00_start.css · 모양 1가지 · 32번 쓰임 · 화면 1곳: pquiz"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("st-o",e.모양)},c={name:".gp-opts · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.gp-opts` · web-prototype/styles/97_giftplan.css · 모양 1가지 · 24번 쓰임 · 화면 2곳: giftplan, giftplan0"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("gp-opts",e.모양)},C={name:".bp-opt · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.bp-opt` · web-prototype/styles/63_start_plan.css · 모양 2가지 · 20번 쓰임 · 화면 2곳: budgetplanwho, moneyrule"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. on"}},options:[0,1]}},render:e=>s("bp-opt",e.모양)},d={name:".mfp-sec · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.mfp-sec` · web-prototype/styles/96_meetprep.css · 모양 2가지 · 20번 쓰임 · 화면 1곳: meetfamily"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. on"}},options:[0,1]}},render:e=>s("mfp-sec",e.모양)},i={name:".ex-opts · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ex-opts` · web-prototype/styles/20_explore.css · 모양 3가지 · 18번 쓰임 · 화면 2곳: dress, honeymoon"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. c4 wph",2:"3. c3 wph"}},options:[0,1,2]}},render:e=>s("ex-opts",e.모양)},B={name:".lq-opt · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.lq-opt` · web-prototype/styles/27_rhythm.css · 모양 1가지 · 18번 쓰임 · 화면 1곳: houserhythm"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("lq-opt",e.모양)},l={name:".br-opts · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.br-opts` · web-prototype/styles/97_blessready.css · 모양 2가지 · 13번 쓰임 · 화면 7곳: hall, hallcompare, hallpref, hallrecord, halltour, wedmood, blessready"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. hp-opts"}},options:[0,1]}},render:e=>s("br-opts",e.모양)},m={name:".ic-cat · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ic-cat` · web-prototype/styles/62_invite.css · 모양 1가지 · 12번 쓰임 · 화면 1곳: invcount"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("ic-cat",e.모양)},A={name:".c2-pick · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.c2-pick` · web-prototype/styles/96_care2.css · 모양 2가지 · 12번 쓰임 · 화면 1곳: care"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. on",1:"2. 기본"}},options:[0,1]}},render:e=>s("c2-pick",e.모양)},y={name:".sit · 내 정보",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.sit` · web-prototype/styles/base.css · 모양 2가지 · 10번 쓰임 · 화면 1곳: registry"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. on",1:"2. 기본"}},options:[0,1]}},render:e=>s("sit",e.모양)},g={name:".st-opt3 · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.st-opt3` · web-prototype/styles/00_start.css · 모양 2가지 · 10번 쓰임 · 화면 1곳: pquiz"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. st-opt4",1:"2. 기본"}},options:[0,1]}},render:e=>s("st-opt3",e.모양)},b={name:".dc-type · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.dc-type` · web-prototype/styles/30_decide.css · 모양 1가지 · 10번 쓰임 · 화면 1곳: propose"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("dc-type",e.모양)},_={name:".st-pick · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.st-pick` · web-prototype/styles/00_start.css · 모양 1가지 · 8번 쓰임 · 화면 1곳: start"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("st-pick",e.모양)},x={name:".wb-pick · 받는 사람 화면",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.wb-pick` · web-prototype/styles/60_web.css · 모양 1가지 · 8번 쓰임 · 화면 1곳: webcm"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("wb-pick",e.모양)},D={name:".pz-opts · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pz-opts` · web-prototype/styles/96_pose.css · 모양 2가지 · 8번 쓰임 · 화면 3곳: hairstyle, makeup, photog"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본",1:"2. bk-opts"}},options:[0,1]}},render:e=>s("pz-opts",e.모양)},f={name:".opt · 그 밖",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.opt` · web-prototype/styles/base.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: mindq"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("opt",e.모양)},F={name:".hs-opt · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.hs-opt` · web-prototype/styles/26_house.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: houselife"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("hs-opt",e.모양)},w={name:".lq-opts · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.lq-opts` · web-prototype/styles/27_rhythm.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: houserhythm"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("lq-opts",e.모양)},h={name:".hp-opt · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.hp-opt` · web-prototype/styles/96_hallpublic2.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: hallpublic"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("hp-opt",e.모양)},k={name:".qa-opt · 오늘의 질문",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.qa-opt` · web-prototype/modules/qna.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: qna"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("qa-opt",e.모양)},T={name:".c2-picks · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.c2-picks` · web-prototype/styles/96_care2.css · 모양 1가지 · 4번 쓰임 · 화면 1곳: care"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("c2-picks",e.모양)},H={name:".fg-pick · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.fg-pick` · web-prototype/styles/96_farguests.css · 모양 1가지 · 4번 쓰임 · 화면 1곳: farguests"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("fg-pick",e.모양)},q={name:".wm-moods · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.wm-moods` · web-prototype/styles/96_music.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: wmlist, wmood"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("wm-moods",e.모양)},E={name:".wm-roles · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.wm-roles` · web-prototype/styles/96_music.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: wmcup, wmusic"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("wm-roles",e.모양)},S={name:".sendopt · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.sendopt` · web-prototype/styles/base.css · 모양 2가지 · 2번 쓰임 · 화면 1곳: cheongmo"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본 · 시트",1:"2. on · 시트"}},options:[0,1]}},render:e=>s("sendopt",e.모양)},v={name:".hs-opts · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.hs-opts` · web-prototype/styles/26_house.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: houselife"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("hs-opts",e.모양)},z={name:".dc-opt · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.dc-opt` · web-prototype/styles/30_decide.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: decide"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("dc-opt",e.모양)},O={name:".dc-types · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.dc-types` · web-prototype/styles/30_decide.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: propose"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("dc-types",e.모양)},L={name:".wb-no · 받는 사람 화면",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.wb-no` · web-prototype/styles/60_web.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: webcm"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("wb-no",e.모양)},N={name:".hf-opt · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.hf-opt` · web-prototype/styles/96_hallflow.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: hallpublic"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("hf-opt",e.모양)},j={name:".hp-opts · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.hp-opts` · web-prototype/styles/96_hallpref.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: hallpublic"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("hp-opts",e.모양)},G={name:".mfp-colors · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.mfp-colors` · web-prototype/styles/96_meetprep.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: meetfamily"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("mfp-colors",e.모양)},I={name:".mfp-secs · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.mfp-secs` · web-prototype/styles/96_meetprep.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: meetfamily"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("mfp-secs",e.모양)},J={name:".pb-opts · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.pb-opts` · web-prototype/styles/96_pbudget.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: pplanopt"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("pb-opts",e.모양)},K={name:".bf-levs · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.bf-levs` · web-prototype/styles/97_budgetfit.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: budgetfit"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("bf-levs",e.모양)},M={name:".bw-pk · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.bw-pk` · web-prototype/styles/97_budgetwho.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: budgetplanwho"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("bw-pk",e.모양)},P={name:".rq-ans · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.rq-ans` · web-prototype/styles/97_rapport2.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: rapportres"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("rq-ans",e.모양)},Q={name:".cc-kinds · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.cc-kinds` · web-prototype/modules/contractcheck.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: contractcheck"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("cc-kinds",e.모양)},R={name:".psw-o · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.psw-o` · web-prototype/modules/progswipe.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: progswipe"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("psw-o",e.모양)},U={name:".qa-opts · 오늘의 질문",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.qa-opts` · web-prototype/modules/qna.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: qna"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. odd"}},options:[0]}},render:e=>s("qa-opts",e.모양)},V={name:".dc-opts · 결정함",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.dc-opts` · web-prototype/styles/30_decide.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: decide"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("dc-opts",e.모양)},W={name:".br-ans · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.br-ans` · web-prototype/styles/97_blessready.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: blessready"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:e=>s("br-ans",e.모양)},X={name:".ge-pick · 탐색",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.ge-pick` · web-prototype/styles/97_guestevent.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: wedevent"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본 · 시트"}},options:[0]}},render:e=>s("ge-pick",e.모양)},ne=["Default","H_gp_o","H_me_pk","H_pz_opt","H_bf_vals","H_pb_opt","H_st_o","H_gp_opts","H_bp_opt","H_mfp_sec","H_ex_opts","H_lq_opt","H_br_opts","H_ic_cat","H_c2_pick","H_sit","H_st_opt3","H_dc_type","H_st_pick","H_wb_pick","H_pz_opts","H_opt","H_hs_opt","H_lq_opts","H_hp_opt","H_qa_opt","H_c2_picks","H_fg_pick","H_wm_moods","H_wm_roles","H_sendopt","H_hs_opts","H_dc_opt","H_dc_types","H_wb_no","H_hf_opt","H_hp_opts","H_mfp_colors","H_mfp_secs","H_pb_opts","H_bf_levs","H_bw_pk","H_rq_ans","H_cc_kinds","H_psw_o","H_qa_opts","H_dc_opts","H_br_ans","H_ge_pick"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "Default · .ex-pick",
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ex-pick\` · web-prototype/styles/20_explore.css · 모양 6가지 · 116번 쓰임 · 화면 7곳: dress, honeymoon, dressmemo, dressresult, photog, photogfind, bouquet"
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
          "0": "1. ex-sty",
          "1": "2. ex-dress",
          "2": "3. 기본",
          "3": "4. ex-mood ex-sty",
          "4": "5. ex-mood ex-sty on",
          "5": "6. ex-opt"
        }
      },
      options: [0, 1, 2, 3, 4, 5]
    }
  },
  render: a => renderComp("ex-pick", a.모양)
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: ".gp-o · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.gp-o\` · web-prototype/styles/97_giftplan.css · 모양 1가지 · 96번 쓰임 · 화면 2곳: giftplan, giftplan0"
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
  render: a => renderComp("gp-o", a.모양)
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: ".me-pk · 내 정보",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.me-pk\` · web-prototype/styles/50_me.css · 모양 5가지 · 64번 쓰임 · 화면 3곳: feedback, registry, mymode"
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
          "0": "1. me-el",
          "1": "2. me-el on",
          "2": "3. me-mode",
          "3": "4. me-mode on",
          "4": "5. 기본"
        }
      },
      options: [0, 1, 2, 3, 4]
    }
  },
  render: a => renderComp("me-pk", a.모양)
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: ".pz-opt · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pz-opt\` · web-prototype/styles/96_pose.css · 모양 2가지 · 54번 쓰임 · 화면 3곳: hairstyle, makeup, photog"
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
          "1": "2. bk-img"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("pz-opt", a.모양)
}`,...t.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: ".bf-vals · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.bf-vals\` · web-prototype/styles/97_budgetfit.css · 모양 1가지 · 50번 쓰임 · 화면 5곳: valueduo, valuelock, valueprio, valuesolo, valuewait"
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
  render: a => renderComp("bf-vals", a.모양)
}`,...u.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: ".pb-opt · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pb-opt\` · web-prototype/styles/96_pbudget.css · 모양 1가지 · 38번 쓰임 · 화면 4곳: pplanopt, pyebaek, pyebaekplan, pyebaekreport"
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
  render: a => renderComp("pb-opt", a.모양)
}`,...a.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: ".st-o · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.st-o\` · web-prototype/styles/00_start.css · 모양 1가지 · 32번 쓰임 · 화면 1곳: pquiz"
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
  render: a => renderComp("st-o", a.모양)
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: ".gp-opts · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.gp-opts\` · web-prototype/styles/97_giftplan.css · 모양 1가지 · 24번 쓰임 · 화면 2곳: giftplan, giftplan0"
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
  render: a => renderComp("gp-opts", a.모양)
}`,...c.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: ".bp-opt · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.bp-opt\` · web-prototype/styles/63_start_plan.css · 모양 2가지 · 20번 쓰임 · 화면 2곳: budgetplanwho, moneyrule"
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
  render: a => renderComp("bp-opt", a.모양)
}`,...C.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: ".ex-opts · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ex-opts\` · web-prototype/styles/20_explore.css · 모양 3가지 · 18번 쓰임 · 화면 2곳: dress, honeymoon"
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
          "1": "2. c4 wph",
          "2": "3. c3 wph"
        }
      },
      options: [0, 1, 2]
    }
  },
  render: a => renderComp("ex-opts", a.모양)
}`,...i.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: ".lq-opt · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.lq-opt\` · web-prototype/styles/27_rhythm.css · 모양 1가지 · 18번 쓰임 · 화면 1곳: houserhythm"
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
  render: a => renderComp("lq-opt", a.모양)
}`,...B.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: ".br-opts · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.br-opts\` · web-prototype/styles/97_blessready.css · 모양 2가지 · 13번 쓰임 · 화면 7곳: hall, hallcompare, hallpref, hallrecord, halltour, wedmood, blessready"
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
          "1": "2. hp-opts"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("br-opts", a.모양)
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: ".c2-pick · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.c2-pick\` · web-prototype/styles/96_care2.css · 모양 2가지 · 12번 쓰임 · 화면 1곳: care"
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
          "1": "2. 기본"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("c2-pick", a.모양)
}`,...A.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: ".sit · 내 정보",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.sit\` · web-prototype/styles/base.css · 모양 2가지 · 10번 쓰임 · 화면 1곳: registry"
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
          "1": "2. 기본"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("sit", a.모양)
}`,...y.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: ".st-opt3 · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.st-opt3\` · web-prototype/styles/00_start.css · 모양 2가지 · 10번 쓰임 · 화면 1곳: pquiz"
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
          "0": "1. st-opt4",
          "1": "2. 기본"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("st-opt3", a.모양)
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: ".st-pick · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.st-pick\` · web-prototype/styles/00_start.css · 모양 1가지 · 8번 쓰임 · 화면 1곳: start"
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
  render: a => renderComp("st-pick", a.모양)
}`,..._.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: ".wb-pick · 받는 사람 화면",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.wb-pick\` · web-prototype/styles/60_web.css · 모양 1가지 · 8번 쓰임 · 화면 1곳: webcm"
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
  render: a => renderComp("wb-pick", a.모양)
}`,...x.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: ".pz-opts · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pz-opts\` · web-prototype/styles/96_pose.css · 모양 2가지 · 8번 쓰임 · 화면 3곳: hairstyle, makeup, photog"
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
          "1": "2. bk-opts"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("pz-opts", a.모양)
}`,...D.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: ".opt · 그 밖",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.opt\` · web-prototype/styles/base.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: mindq"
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
  render: a => renderComp("opt", a.모양)
}`,...f.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: ".hs-opt · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hs-opt\` · web-prototype/styles/26_house.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: houselife"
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
  render: a => renderComp("hs-opt", a.모양)
}`,...F.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: ".lq-opts · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.lq-opts\` · web-prototype/styles/27_rhythm.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: houserhythm"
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
  render: a => renderComp("lq-opts", a.모양)
}`,...w.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: ".hp-opt · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hp-opt\` · web-prototype/styles/96_hallpublic2.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: hallpublic"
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
  render: a => renderComp("hp-opt", a.모양)
}`,...h.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: ".qa-opt · 오늘의 질문",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.qa-opt\` · web-prototype/modules/qna.css · 모양 1가지 · 6번 쓰임 · 화면 1곳: qna"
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
  render: a => renderComp("qa-opt", a.모양)
}`,...k.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: ".c2-picks · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.c2-picks\` · web-prototype/styles/96_care2.css · 모양 1가지 · 4번 쓰임 · 화면 1곳: care"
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
  render: a => renderComp("c2-picks", a.모양)
}`,...T.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: ".fg-pick · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.fg-pick\` · web-prototype/styles/96_farguests.css · 모양 1가지 · 4번 쓰임 · 화면 1곳: farguests"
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
  render: a => renderComp("fg-pick", a.모양)
}`,...H.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: ".wm-moods · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.wm-moods\` · web-prototype/styles/96_music.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: wmlist, wmood"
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
  render: a => renderComp("wm-moods", a.모양)
}`,...q.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: ".wm-roles · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.wm-roles\` · web-prototype/styles/96_music.css · 모양 1가지 · 4번 쓰임 · 화면 2곳: wmcup, wmusic"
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
  render: a => renderComp("wm-roles", a.모양)
}`,...E.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: ".sendopt · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.sendopt\` · web-prototype/styles/base.css · 모양 2가지 · 2번 쓰임 · 화면 1곳: cheongmo"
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
          "0": "1. 기본 · 시트",
          "1": "2. on · 시트"
        }
      },
      options: [0, 1]
    }
  },
  render: a => renderComp("sendopt", a.모양)
}`,...S.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: ".hs-opts · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hs-opts\` · web-prototype/styles/26_house.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: houselife"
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
  render: a => renderComp("hs-opts", a.모양)
}`,...v.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: ".dc-opt · 결정함",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.dc-opt\` · web-prototype/styles/30_decide.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: decide"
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
  render: a => renderComp("dc-opt", a.모양)
}`,...z.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: ".dc-types · 결정함",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.dc-types\` · web-prototype/styles/30_decide.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: propose"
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
  render: a => renderComp("dc-types", a.모양)
}`,...O.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: ".hf-opt · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hf-opt\` · web-prototype/styles/96_hallflow.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: hallpublic"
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
  render: a => renderComp("hf-opt", a.모양)
}`,...N.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: ".hp-opts · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.hp-opts\` · web-prototype/styles/96_hallpref.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: hallpublic"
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
  render: a => renderComp("hp-opts", a.모양)
}`,...j.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: ".mfp-colors · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.mfp-colors\` · web-prototype/styles/96_meetprep.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: meetfamily"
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
  render: a => renderComp("mfp-colors", a.모양)
}`,...G.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: ".mfp-secs · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.mfp-secs\` · web-prototype/styles/96_meetprep.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: meetfamily"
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
  render: a => renderComp("mfp-secs", a.모양)
}`,...I.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: ".pb-opts · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.pb-opts\` · web-prototype/styles/96_pbudget.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: pplanopt"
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
  render: a => renderComp("pb-opts", a.모양)
}`,...J.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: ".bf-levs · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.bf-levs\` · web-prototype/styles/97_budgetfit.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: budgetfit"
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
  render: a => renderComp("bf-levs", a.모양)
}`,...K.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: ".bw-pk · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.bw-pk\` · web-prototype/styles/97_budgetwho.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: budgetplanwho"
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
  render: a => renderComp("bw-pk", a.모양)
}`,...M.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: ".rq-ans · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.rq-ans\` · web-prototype/styles/97_rapport2.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: rapportres"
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
  render: a => renderComp("rq-ans", a.모양)
}`,...P.parameters?.docs?.source}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: ".cc-kinds · 결정함",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.cc-kinds\` · web-prototype/modules/contractcheck.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: contractcheck"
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
  render: a => renderComp("cc-kinds", a.모양)
}`,...Q.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: ".psw-o · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.psw-o\` · web-prototype/modules/progswipe.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: progswipe"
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
  render: a => renderComp("psw-o", a.모양)
}`,...R.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: ".qa-opts · 오늘의 질문",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.qa-opts\` · web-prototype/modules/qna.css · 모양 1가지 · 2번 쓰임 · 화면 1곳: qna"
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
          "0": "1. odd"
        }
      },
      options: [0]
    }
  },
  render: a => renderComp("qa-opts", a.모양)
}`,...U.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: ".dc-opts · 결정함",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.dc-opts\` · web-prototype/styles/30_decide.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: decide"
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
  render: a => renderComp("dc-opts", a.모양)
}`,...V.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: ".br-ans · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.br-ans\` · web-prototype/styles/97_blessready.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: blessready"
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
  render: a => renderComp("br-ans", a.모양)
}`,...W.parameters?.docs?.source}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: ".ge-pick · 탐색",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.ge-pick\` · web-prototype/styles/97_guestevent.css · 모양 1가지 · 1번 쓰임 · 화면 1곳: wedevent"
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
  render: a => renderComp("ge-pick", a.모양)
}`,...X.parameters?.docs?.source}}};export{n as Default,K as H_bf_levs,u as H_bf_vals,C as H_bp_opt,W as H_br_ans,l as H_br_opts,M as H_bw_pk,A as H_c2_pick,T as H_c2_picks,Q as H_cc_kinds,z as H_dc_opt,V as H_dc_opts,b as H_dc_type,O as H_dc_types,i as H_ex_opts,H as H_fg_pick,X as H_ge_pick,o as H_gp_o,c as H_gp_opts,N as H_hf_opt,h as H_hp_opt,j as H_hp_opts,F as H_hs_opt,v as H_hs_opts,m as H_ic_cat,B as H_lq_opt,w as H_lq_opts,r as H_me_pk,G as H_mfp_colors,d as H_mfp_sec,I as H_mfp_secs,f as H_opt,a as H_pb_opt,J as H_pb_opts,R as H_psw_o,t as H_pz_opt,D as H_pz_opts,k as H_qa_opt,U as H_qa_opts,P as H_rq_ans,S as H_sendopt,y as H_sit,p as H_st_o,g as H_st_opt3,_ as H_st_pick,L as H_wb_no,x as H_wb_pick,q as H_wm_moods,E as H_wm_roles,ne as __namedExportsOrder,se as default};
