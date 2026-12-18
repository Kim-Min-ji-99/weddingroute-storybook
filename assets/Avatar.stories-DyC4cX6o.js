import{C as c}from"./curated-C7DoEm73.js";import{renderComp as r}from"./catalog-6hMZs7u2.js";import"./preload-helper-PPVm8Dsz.js";import"./iframe-YNRWRNiS.js";const t=c.Avatar||{},l={title:"Components/Avatar",tags:["autodocs"],parameters:{docs:{description:{component:`**사람 표시** — 동그라미 안에 이름(첫 글자)이 들어간 것만 아바타예요 · 여러 명은 겹쳐서(.avs) · 색은 역할마다 Surface 파스텔 하나(신부 blush · 신랑 sky · 부모님 sage · 친구 · 크루 lilac · 하객 · 그 밖 sand) · 글자는 --ink.

**쓰는 규칙**

- 색은 손으로 고르지 않고 avRole(이름)이 정해요
- 실제 얼굴 사진은 쓰지 않아요(생체정보)
- 물음표 · 더하기 · 아이콘이 든 동그라미, 이름 글자 · 이름 입력칸은 아바타가 아니에요

### 시안에서 모은 같은 종류 · 2개

왼쪽 목록에서 하나씩 열어 '모양' 컨트롤로 변형을 봐요.

| 클래스 | 화면 묶음 | 쓰인 횟수 | 모양 | 원본 |
|---|---|---|---|---|
| \`.av\` | 홈 | 98 | 3 | \`base.css\` |
| \`.avs\` | 홈 | 90 | 1 | \`base.css\` |`}}}},e=t.Sizes,s=t.Default,n={name:".av · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.av` · web-prototype/styles/base.css · 모양 3가지 · 98번 쓰임 · 화면 30곳: account, checklist, decide, home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, housecond, names, psecretpartner, report, valueduo, webcm …"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. b lg me-avbtn",1:"2. 기본",2:"3. b"}},options:[0,1,2]}},render:a=>r("av",a.모양)},o={name:".avs · 홈",tags:["!autodocs"],parameters:{frame:"none",docs:{description:{story:"`.avs` · web-prototype/styles/base.css · 모양 1가지 · 90번 쓰임 · 화면 21곳: account, checklist, cmdone, familymap, home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, joinplan, me, psecretpartner, report, webcm …"}}},args:{모양:0},argTypes:{모양:{description:"시안에서 본 모양(변형)",control:{type:"select",labels:{0:"1. 기본"}},options:[0]}},render:a=>r("avs",a.모양)},d=["Sizes","Default","H_av","H_avs"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:"K.Sizes",...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"K.Default",...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: ".av · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.av\` · web-prototype/styles/base.css · 모양 3가지 · 98번 쓰임 · 화면 30곳: account, checklist, decide, home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, housecond, names, psecretpartner, report, valueduo, webcm …"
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
          "0": "1. b lg me-avbtn",
          "1": "2. 기본",
          "2": "3. b"
        }
      },
      options: [0, 1, 2]
    }
  },
  render: a => renderComp("av", a.모양)
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: ".avs · 홈",
  tags: ['!autodocs'],
  parameters: {
    frame: 'none',
    docs: {
      description: {
        story: "\`.avs\` · web-prototype/styles/base.css · 모양 1가지 · 90번 쓰임 · 화면 21곳: account, checklist, cmdone, familymap, home, homebless, homeblessask, homeinvapp, homeinvask, homeinvother, homeinvsent, joinplan, me, psecretpartner, report, webcm …"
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
  render: a => renderComp("avs", a.모양)
}`,...o.parameters?.docs?.source}}};export{s as Default,n as H_av,o as H_avs,e as Sizes,d as __namedExportsOrder,l as default};
