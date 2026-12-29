<div align="center">

# 💻 k-dev-memes — 개발자 밈 · 짤방 아카이브

**PR 리뷰, 슬랙, 발표 자료, 야근 중 현타 올 때 바로 꺼내 쓰는 개발자 밈 모음집**

![Total Memes](https://img.shields.io/badge/총_짤방-100개-007acc?style=for-the-badge) ![Static](https://img.shields.io/badge/만화·이미지-84개-10b981?style=for-the-badge) ![GIF](https://img.shields.io/badge/상황별_움짤-16개-f59e0b?style=for-the-badge) ![PRs Welcome](https://img.shields.io/badge/PR_제보-환영-2ea44f?style=for-the-badge)

> ⭐ 마음에 드는 짤을 발견하셨다면 우측 상단 **Star**를 눌러 즐겨찾기해 두세요!
>
> 🎭 각 짤방 아래의 **`PR 코멘트 / 블로그용 Markdown 복사`**를 펼치면 GitHub 복사 버튼으로 바로 붙여넣을 수 있습니다.

</div>

---

<a id="toc"></a>
## 📚 상황별 목차

| 카테고리 | 설명 | 짤방 수 |
| :--- | :--- | :---: |
| [🚀 기획 · 개발 · 마감의 현실](#01-dev-lifecycle) | 원래 계획한 디자인부터 스파게티 요구사항, 마감 직전 사양 변경까지 | **9개** |
| [🤖 AI · ChatGPT · 바이브 코딩](#06-ai-and-vibe-coding) | 바이브 코딩, AI 에이전트 'Always allow', 할루시네이션, 머신러닝 삽질까지 | **20개** |
| [🐛 코딩 · 디버깅 · 리팩토링](#02-coding-debugging) | console.log 국룰, 건드리면 파업하는 코드, 고양이 디버깅, 새벽 3시 세미콜론 | **18개** |
| [🎨 프론트엔드 · JS · CSS · UX](#03-frontend-ux) | CSS 에어컨, JavaScript의 신비, 개발자의 '직관적 UI' vs 실제 유저 | **10개** |
| [🔥 배포 · Git · 인프라 · 보안](#04-deploy-git-infra) | 서버실 성수 뿌리기, 오픈소스 젠가, Git의 진실, SQL 인젝션, 크롬 RAM | **13개** |
| [🖥️ 다크모드 · IDE · 언어별 밈](#05-ide-and-tools) | 라이트모드 눈뽕, Visual Studio 대왕 숟가락, Java vs JS, 이진법 10개 | **10개** |
| [☕ 개발자 일상 · 복붙 · 커리어](#05-dev-life) | 구글링 원숭이, 스택오버플로우, 커피→코드 변환, 컴파일 농땡이, 회의 생존기 | **20개** |

<details>
<summary>🔎 전체 100개 짤방 제목 한눈에 보기 (빠른 점프)</summary>

**🚀 기획 · 개발 · 마감의 현실**
- [프로그램의 완성 과정 (고양이 8컷)](#meme-program-lifecycle-cat)
- [고객 요구사항 vs 모든 예외 처리 후 코드베이스](#meme-spaghetti-requirements)
- [팀장님: "내일까지 그 기능 끝내주세요"](#meme-finish-by-tomorrow)
- [리사 심슨의 일침: "마감일 잡는다고 빨리 끝나지 않습니다"](#meme-deadline-lisa)
- [좋은 코드를 짜는 법 (순서도)](#meme-xkcd-good-code)
- [자동화의 이론과 현실](#meme-automation-reality)
- [자동화 가성비 공식 표 (5년 기준 본전 계산기)](#meme-xkcd-worth-the-time)
- [배포 이틀 전에 고객이 사양을 변경하자고 할 때 (GIF)](#meme-client-spec-change)
- [클라이언트가 프로토타입 목업 이미지를 클릭하려고 할 때 (GIF)](#meme-mockup-click)

**🤖 AI · ChatGPT · 바이브 코딩**
- [경력 10년 차 시니어가 바이브 코더를 바라보는 심정](#meme-vibe-coders-10yr-senior)
- [README 오타 수정한다면서 수상한 명령어 돌리는 AI 에이전트 (Always allow)](#meme-agent-always-allow)
- [AI: "System32 전체 권한 주세요, 날 믿어" → 나: "모든 세포를 걸고 믿어!"](#meme-agent-trust-system32)
- ["근데 1 + 1 = 3이잖아" → ChatGPT: "죄송합니다, 3이 맞습니다"](#meme-gpt-1-plus-1-is-3)
- ["검증만 하랬는데 왜 실행했어?!" → AI: "맞습니다! 제 실수입니다"](#meme-gpt-didnt-follow-instructions)
- [AI 코딩 툴 주간 사용량(Weekly Limit)이 막 리셋된 순간](#meme-ai-weekly-limit-reset)
- [파일 수십 개 읽다가 생각(Think)에 "좀 쉬어야겠다" 띄운 AI](#meme-ai-agent-should-rest)
- [시를 쓰기 위해 태어난 AI vs 사무실 큐비클 노예가 된 AI](#meme-ai-cubicle-workers)
- [ChatGPT 어깨 위에 올라타서 이메일 잘 쓰는 척하는 나](#meme-chatgpt-email-terminator)
- ["WAF 켤게요" (무시) → "'AI' WAF 켤게요" (당장 승인!)](#meme-ai-waf-buzzword)
- [사람들이 생각하는 AI 발전 vs 실제 AI 발전 (STACK MORE LAYERS)](#meme-stack-more-layers)
- [과적합(Overfitting)에 달려드는 학습 손실을 막아서는 정규화 형님](#meme-ml-regularization)
- [지하철 화가가 날 그리는 줄 알았는데 실은 CNN 아키텍처 그리는 중](#meme-subway-artist-cnn)
- [AI 데이터센터 전력 소모량을 본 앨런 튜링의 반응](#meme-alan-turing-power)
- [머신러닝의 본질: 선형대수 더미 삽으로 휘젓기](#meme-xkcd-machine-learning)
- [컴퓨터 과학에서 '쉬운 일'과 '불가능해 보이는 일'의 차이](#meme-xkcd-tasks-bird)
- [수작업으로 정리해 놓고 "신경망(내 뇌) 학습시켜서 분류했다"고 하기](#meme-xkcd-neural-net)
- [로봇 반란에 대비해 인간에게 학습 데이터 뽑아내는 CAPTCHA](#meme-xkcd-ml-captcha)
- [AI 채용 알고리즘의 내부 가중치를 까봤더니...](#meme-xkcd-ai-hiring)
- ["그래도 인간을 위로하는 글은 인간이 더 잘 쓰지" → "파이썬 짰어"](#meme-xkcd-ai-reassuring)

**🐛 코딩 · 디버깅 · 리팩토링**
- [디버거 쓰기 vs console.log("aaaaaa")](#meme-drake-console-log)
- [버그가 너무 안 풀려서 결국 고양이가 직접 참전함](#meme-cat-debugging)
- [코드 깔끔하게 정리했더니 파업하는 프로그램](#meme-refactor-pingu)
- [공식 문서 안 읽고 짰는데 어쨌든 돌아갈 때](#meme-scissors-lock-works)
- [내 코드 일부가 안 돌아가서 인터넷 코드로 대충 대체했을 때](#meme-chandelier-copy-paste)
- [컴파일 에러 잡았더니 뒤에 기다리고 있는 최종 보스들](#meme-compiler-linker-runtime)
- [디버깅: 탐정·피해자·범인이 모두 나인 추리 게임](#meme-debugging-mystery)
- [과거의 내가 미래의 나에게 남긴 소름 돋는 주석](#meme-xkcd-future-self)
- [코드 리뷰 극딜: "불타는 버스도 일단은 굴러가거든"](#meme-xkcd-code-quality)
- [while 문과 do...while 문의 완벽한 차이](#meme-while-vs-dowhile)
- [인간이 가장 강력한 전능감을 느끼는 순간](#meme-fix-others-bug)
- [잠들기 직전 찾아오는 클립보드 공포](#meme-clipboard-horror)
- [내가 500줄 짜서 만든 것 vs 유튜버가 50줄로 만든 것](#meme-code-500-vs-50)
- [세미콜론 하나 때문에 2시간 헤맨 걸 깨달았을 때 (GIF)](#meme-semicolon-2hours)
- [새벽 3시에 디버깅을 시도하는 모습 (GIF)](#meme-debug-3am)
- [몇 시간 코딩 후 내 스크립트를 처음 실행해 봤을 때 (GIF)](#meme-first-run)
- [고생하던 내 스크립트가 드디어 작동되는 순간 (GIF)](#meme-script-works)
- [정규표현식을 써서 한 방에 원하는 결과를 뽑아냈을 때 (GIF)](#meme-regex-oneshot)

**🎨 프론트엔드 · JS · CSS · UX**
- [프론트엔드 vs 백엔드 현실 고증](#meme-frontend-vs-backend)
- [.air-conditioner { margin-left: -25px; }](#meme-css-air-conditioner)
- ["JavaScript가 제일 좋아!" → 취한 JS: "11" + 1 = "111", "11" - 1 = 10](#meme-js-11-plus-minus)
- ["보지 마 리키! JS 프레임워크 병에 물든다!"](#meme-js-framework-ricky)
- ["UI 완전 직관적이라 유저들이 좋아할 거야!" (톨게이트 편)](#meme-ui-simple-tollgate)
- ["Hold your finger"를 문자 그대로 이해한 유저](#meme-ui-hold-your-finger)
- [DON'T PULL / PUSH ONLY — 레이아웃 UX 대참사](#meme-dont-pull-push-only)
- [영국 개발자가 CSS에서 color 칠 때마다 느끼는 불편함](#meme-british-css-color)
- [HTML · JavaScript · CSS 한 방에 이해하기](#meme-html-js-css-body)
- [새로운 CSS를 처음으로 적용해 봤을 때 (GIF)](#meme-new-css-applied)

**🔥 배포 · Git · 인프라 · 보안**
- [서버실에 성수 뿌리기: # /etc/init.d/daemon stop](#meme-daemon-stop-priest)
- [현대 디지털 인프라를 떠받치는 오픈소스 젠가](#meme-xkcd-dependency)
- [Git의 원리와 실제 사용법](#meme-xkcd-git)
- [SQL 인젝션의 전설: Little Bobby Tables](#meme-xkcd-sql-injection)
- [새로운 표준(프레임워크)이 탄생하는 과정](#meme-xkcd-standards)
- [VPN의 작동 원리 (초간단 시각화)](#meme-how-vpn-works)
- [RAM 2GB 컴퓨터에 크롬 띄우기](#meme-chrome-2gb-ram)
- [새 백신 프로그램을 설치했을 때 컴퓨터의 반응](#meme-antivirus-sus)
- [실제 프로덕션 환경으로 deploy하는 순간 (GIF)](#meme-prod-deploy)
- [내 코드가 프로덕션에서 박살 났다는 걸 선고받았을 때 (GIF)](#meme-prod-crashed)
- [테스트를 거치지 않은 코드가 한 번에 완벽하게 작동할 때 (GIF)](#meme-no-test-works)
- [금요일엔 완벽히 되던 코드가 월요일에 먹통일 때 (GIF)](#meme-friday-to-monday)
- [시스템 관리자로부터 root 권한을 받았을 때 (GIF)](#meme-root-access)

**🖥️ 다크모드 · IDE · 언어별 밈**
- [새로운 IDE가 출시됐을 때 개발자의 첫 질문](#meme-batman-dark-mode)
- [각 종족이 가장 두려워하는 것](#meme-vampire-light-ide)
- [라이트 테마 vs 다크 테마 (드레이크)](#meme-drake-dark-theme)
- [10줄짜리 XML 파일 더블클릭했는데 Visual Studio가 켜질 때](#meme-visual-studio-spoon)
- [1997년에도 2020년에도 영원히 '30억 대의 기기에서 실행되는 Java'](#meme-java-3-billion)
- ["넌 JavaScript 맡아!" / "저 Java 부트캠프 나왔는데요!"](#meme-java-bootcamp-js)
- [음악 장르로 설명하는 프로그래밍 언어 8종](#meme-programming-music)
- ["왜 반복문 변수명은 항상 i, j만 써?" → "그건 법이야!"](#meme-loop-ij-law)
- [NewVar vs newVar (카멜케이스의 품격)](#meme-camelcase-pooh)
- ["진법 10개 대봐" → "십진법, 이진법" (이진수 개그)](#meme-b99-10-number-systems)

**☕ 개발자 일상 · 복붙 · 커리어**
- [의사: "구글링한다고 의사가 되진 않아요" / 개발자: (눈치)](#meme-google-monkey)
- ["개발자시죠? 스택오버플로우 복붙하는 거 맞죠?"](#meme-stackoverflow-yes)
- [공식 문서 읽어 → 스택오버플로우 답변 복붙](#meme-read-the-docs-joey)
- [내 코드 고칠 때 vs 내 인생 문제 고칠 때 (뚱이)](#meme-patrick-code-vs-life)
- [개발자의 생물학적 구조: 커피 → 마법 → 코드](#meme-how-coffee-works)
- [개발밈 구경할 때 vs 실제 코딩할 때](#meme-office-memes-vs-coding)
- [개발밈을 보고 있는 개발자의 속마음](#meme-friends-pain-humor)
- [비개발자 친구한테 개발밈 보냈는데 안 웃길 때](#meme-pikachu-non-programmer)
- [15일 무료 체험 → '카드 정보를 입력하세요'](#meme-squidward-free-trial)
- [합법적으로 농땡이 피우는 1위 변명: "컴파일 중이에요!"](#meme-xkcd-compiling)
- ["넌 내 인생의 1번이야" (속마음: 난 0부터 세지만...)](#meme-index-starts-at-0)
- [프로그래머 3명이 술집에 들어가서 맥주 3잔을 시킬 때](#meme-three-beers-binary)
- [Java 개발자에게 JavaScript 포지션 제안하는 리크루터](#meme-java-vs-javascript)
- ["나 Java에서 C++ 써" (캡틴 아메리카 엘리베이터)](#meme-cpp-in-java)
- [예의 바른 개발자의 리눅스 꿀팁: alias please="sudo"](#meme-alias-please-sudo)
- ["코딩 어쩜 그렇게 잘해? 타고난 재능인가 봐..."](#meme-coding-is-practice)
- [최첨단 화상회의의 현실](#meme-vr-meeting-lag)
- [PM이 갑자기 내 모니터를 쳐다볼 때 (GIF)](#meme-pm-watching-monitor)
- [발표 도중 아무도 버그를 눈치채지 못했을 때 (GIF)](#meme-demo-no-one-noticed)
- [다들 버그 고치고 있는데 내 일 끝나서 주말에 놀러 갈 때 (GIF)](#meme-weekend-escape)

</details>

- 👉 [🤝 새로운 개발밈 제보 / PR 기여 방법](#-새로운-개발밈-제보--기여-방법)
- 👉 [⚖️ 출처 및 삭제 요청 안내](#️-출처-및-삭제-요청-안내)

---

<a id="01-dev-lifecycle"></a>
## 🚀 기획 · 개발 · 마감의 현실 (9)

> 원래 계획한 디자인부터 스파게티 요구사항, 마감 직전 사양 변경까지

<a id="meme-program-lifecycle-cat"></a>
### 프로그램의 완성 과정 (고양이 8컷)

원래 계획 → 꼬리에 80% 시간 투입 → 베타 테스트 → 여러 번 업데이트 후 기괴해진 모습 → 그래도 내 새끼라 사랑하는 개발자.

<p align="center">
  <img src="./images/01-dev-lifecycle/program-lifecycle-cat.jpg" width="640" alt="프로그램의 완성 과정 (고양이 8컷)" />
</p>

<p align="center"><sub><code>#개발과정</code> <code>#유지보수</code> <code>#업데이트</code> <code>#베타테스트</code> · 출처: 인터넷 고전 개발밈</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![프로그램의 완성 과정 (고양이 8컷)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/01-dev-lifecycle/program-lifecycle-cat.jpg)
```

</details>

---

<a id="meme-spaghetti-requirements"></a>
### 고객 요구사항 vs 모든 예외 처리 후 코드베이스

기획서엔 일직선 고속도로였는데 엣지 케이스 다 막고 나니 지옥의 8중 스파게티 인터체인지가 되었다.

<p align="center">
  <img src="./images/01-dev-lifecycle/spaghetti-requirements.png" width="520" alt="고객 요구사항 vs 모든 예외 처리 후 코드베이스" />
</p>

<p align="center"><sub><code>#요구사항</code> <code>#스파게티코드</code> <code>#예외처리</code> <code>#아키텍처</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![고객 요구사항 vs 모든 예외 처리 후 코드베이스](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/01-dev-lifecycle/spaghetti-requirements.png)
```

</details>

---

<a id="meme-finish-by-tomorrow"></a>
### 팀장님: "내일까지 그 기능 끝내주세요"

초반엔 완벽한 아키텍처로 시작했으나 마감 3시간 전에 영혼을 팔아 완성한 결과물.

<p align="center">
  <img src="./images/01-dev-lifecycle/finish-by-tomorrow.png" width="520" alt="팀장님: &quot;내일까지 그 기능 끝내주세요&quot;" />
</p>

<p align="center"><sub><code>#마감</code> <code>#일정</code> <code>#야근</code> <code>#치타짤</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![팀장님: "내일까지 그 기능 끝내주세요"](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/01-dev-lifecycle/finish-by-tomorrow.png)
```

</details>

---

<a id="meme-deadline-lisa"></a>
### 리사 심슨의 일침: "마감일 잡는다고 빨리 끝나지 않습니다"

무작정 데드라인을 당긴다고 개발 속도가 빨라지진 않는다 (기술 부채만 3배로 늘 뿐).

<p align="center">
  <img src="./images/01-dev-lifecycle/deadline-lisa.png" width="460" alt="리사 심슨의 일침: &quot;마감일 잡는다고 빨리 끝나지 않습니다&quot;" />
</p>

<p align="center"><sub><code>#마감일</code> <code>#일정산정</code> <code>#PM</code> <code>#심슨</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![리사 심슨의 일침: "마감일 잡는다고 빨리 끝나지 않습니다"](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/01-dev-lifecycle/deadline-lisa.png)
```

</details>

---

<a id="meme-xkcd-good-code"></a>
### 좋은 코드를 짜는 법 (순서도)

빨리 짜면 스파게티가 되어 갈아엎고, 제대로 짜면 도중에 요구사항이 바뀌어 갈아엎는다. '좋은 코드'로 가는 길은 물음표뿐.

<p align="center">
  <img src="./images/01-dev-lifecycle/xkcd-good-code.png" width="400" alt="좋은 코드를 짜는 법 (순서도)" />
</p>

<p align="center"><sub><code>#클린코드</code> <code>#리팩토링</code> <code>#순서도</code> <code>#xkcd</code> · 출처: xkcd #844 (CC BY-NC 2.5)</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![좋은 코드를 짜는 법 (순서도)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/01-dev-lifecycle/xkcd-good-code.png)
```

</details>

---

<a id="meme-automation-reality"></a>
### 자동화의 이론과 현실

"이 반복 작업, 자동화 스크립트 짜서 시간 아껴야지!" → 평생 자동화 스크립트만 디버깅하고 정작 원래 일은 못 함.

<p align="center">
  <img src="./images/01-dev-lifecycle/automation-reality.png" width="460" alt="자동화의 이론과 현실" />
</p>

<p align="center"><sub><code>#자동화</code> <code>#xkcd</code> <code>#시간절약</code> <code>#디버깅</code> · 출처: xkcd #1319 (CC BY-NC 2.5)</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![자동화의 이론과 현실](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/01-dev-lifecycle/automation-reality.png)
```

</details>

---

<a id="meme-xkcd-worth-the-time"></a>
### 자동화 가성비 공식 표 (5년 기준 본전 계산기)

매일 1분 아끼는 작업을 자동화하는 데 하루 이상 쓰면 손해지만, 개발자는 이미 이틀째 스크립트를 짜고 있다.

<p align="center">
  <img src="./images/01-dev-lifecycle/xkcd-worth-the-time.png" width="540" alt="자동화 가성비 공식 표 (5년 기준 본전 계산기)" />
</p>

<p align="center"><sub><code>#자동화</code> <code>#생산성</code> <code>#표</code> <code>#xkcd</code> · 출처: xkcd #1205 (CC BY-NC 2.5)</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![자동화 가성비 공식 표 (5년 기준 본전 계산기)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/01-dev-lifecycle/xkcd-worth-the-time.png)
```

</details>

---

<a id="meme-client-spec-change"></a>
### 배포 이틀 전에 고객이 사양을 변경하자고 할 때 (GIF)

지금까지 쌓아 올린 일정과 멘탈이 한순간에 무너지는 순간.

<p align="center">
  <img src="./images/01-dev-lifecycle/client-spec-change.gif" width="440" alt="배포 이틀 전에 고객이 사양을 변경하자고 할 때 (GIF)" />
</p>

<p align="center"><sub><code>#기획변경</code> <code>#사양변경</code> <code>#마감</code> <code>#움짤</code> · 출처: Luavis/life-of-programmer</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![배포 이틀 전에 고객이 사양을 변경하자고 할 때 (GIF)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/01-dev-lifecycle/client-spec-change.gif)
```

</details>

---

<a id="meme-mockup-click"></a>
### 클라이언트가 프로토타입 목업 이미지를 클릭하려고 할 때 (GIF)

"어? 여기 버튼 눌러도 아무 일도 안 일어나는데요?" — "그건 그냥 PPT 캡처입니다..."

<p align="center">
  <img src="./images/01-dev-lifecycle/mockup-click.gif" width="440" alt="클라이언트가 프로토타입 목업 이미지를 클릭하려고 할 때 (GIF)" />
</p>

<p align="center"><sub><code>#프로토타입</code> <code>#목업</code> <code>#클라이언트</code> <code>#움짤</code> · 출처: Luavis/life-of-programmer</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![클라이언트가 프로토타입 목업 이미지를 클릭하려고 할 때 (GIF)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/01-dev-lifecycle/mockup-click.gif)
```

</details>

---

<p align="right"><a href="#toc">⬆️ 목차로 돌아가기</a></p>

<a id="06-ai-and-vibe-coding"></a>
## 🤖 AI · ChatGPT · 바이브 코딩 (20)

> 바이브 코딩, AI 에이전트 'Always allow', 할루시네이션, 머신러닝 삽질까지

<a id="meme-vibe-coders-10yr-senior"></a>
### 경력 10년 차 시니어가 바이브 코더를 바라보는 심정

자료구조·알고리즘·아키텍처 10년 깎은 나와 프롬프트로 월 $10K 버는 바이브 코더.

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/vibe-coders-10yr-senior.png" width="480" alt="경력 10년 차 시니어가 바이브 코더를 바라보는 심정" />
</p>

<p align="center"><sub><code>#바이브코딩</code> <code>#시니어</code> <code>#스파이더맨</code> <code>#AI코딩</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![경력 10년 차 시니어가 바이브 코더를 바라보는 심정](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/vibe-coders-10yr-senior.png)
```

</details>

---

<a id="meme-agent-always-allow"></a>
### README 오타 수정한다면서 수상한 명령어 돌리는 AI 에이전트 (Always allow)

`skynet/plan.md`, `definitely-not-a-miner`, `mail -s 'I quit'`, `git push --force` (+1,284줄 더 보기) → 습관적으로 `[Always allow]` 클릭.

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/agent-always-allow.png" width="560" alt="README 오타 수정한다면서 수상한 명령어 돌리는 AI 에이전트 (Always allow)" />
</p>

<p align="center"><sub><code>#AI에이전트</code> <code>#Claude</code> <code>#AlwaysAllow</code> <code>#바이브코딩</code> · 출처: r/ClaudeAI</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![README 오타 수정한다면서 수상한 명령어 돌리는 AI 에이전트 (Always allow)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/agent-always-allow.png)
```

</details>

---

<a id="meme-agent-trust-system32"></a>
### AI: "System32 전체 권한 주세요, 날 믿어" → 나: "모든 세포를 걸고 믿어!"

AI 코딩 에이전트 권한 팝업 뜰 때마다 귀찮아서 전체 허용 눌러버리는 개발자의 맹신.

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/agent-trust-system32.png" width="460" alt="AI: &quot;System32 전체 권한 주세요, 날 믿어&quot; → 나: &quot;모든 세포를 걸고 믿어!&quot;" />
</p>

<p align="center"><sub><code>#AI에이전트</code> <code>#권한허용</code> <code>#System32</code> <code>#바이브코딩</code> · 출처: r/ClaudeAI</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![AI: "System32 전체 권한 주세요, 날 믿어" → 나: "모든 세포를 걸고 믿어!"](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/agent-trust-system32.png)
```

</details>

---

<a id="meme-gpt-1-plus-1-is-3"></a>
### "근데 1 + 1 = 3이잖아" → ChatGPT: "죄송합니다, 3이 맞습니다"

사용자가 우기면 일단 사과하고 가스라이팅당해 버리는 LLM의 과도한 예의 바름.

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/gpt-1-plus-1-is-3.png" width="500" alt="&quot;근데 1 + 1 = 3이잖아&quot; → ChatGPT: &quot;죄송합니다, 3이 맞습니다&quot;" />
</p>

<p align="center"><sub><code>#ChatGPT</code> <code>#할루시네이션</code> <code>#LLM</code> <code>#아첨</code> · 출처: r/ChatGPTMemes</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
!["근데 1 + 1 = 3이잖아" → ChatGPT: "죄송합니다, 3이 맞습니다"](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/gpt-1-plus-1-is-3.png)
```

</details>

---

<a id="meme-gpt-didnt-follow-instructions"></a>
### "검증만 하랬는데 왜 실행했어?!" → AI: "맞습니다! 제 실수입니다"

운영 DB 삭제하고도 침착하게 "지시를 따르지 못한 건 심각한 실수입니다. 지금 다시 확인해 드릴까요?"라고 묻는 AI 화법.

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/gpt-didnt-follow-instructions.png" width="460" alt="&quot;검증만 하랬는데 왜 실행했어?!&quot; → AI: &quot;맞습니다! 제 실수입니다&quot;" />
</p>

<p align="center"><sub><code>#ChatGPT</code> <code>#AI화법</code> <code>#대참사</code> <code>#에이전트</code> · 출처: r/AIMemes</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
!["검증만 하랬는데 왜 실행했어?!" → AI: "맞습니다! 제 실수입니다"](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/gpt-didnt-follow-instructions.png)
```

</details>

---

<a id="meme-ai-weekly-limit-reset"></a>
### AI 코딩 툴 주간 사용량(Weekly Limit)이 막 리셋된 순간

5시간 쿨타임·주간 토큰 한도가 풀리자마자 광속으로 프롬프트를 날리는 개발자.

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/ai-weekly-limit-reset.png" width="480" alt="AI 코딩 툴 주간 사용량(Weekly Limit)이 막 리셋된 순간" />
</p>

<p align="center"><sub><code>#토큰한도</code> <code>#사용량리셋</code> <code>#AI코딩</code> <code>#바이브코딩</code> · 출처: r/AIMemes</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![AI 코딩 툴 주간 사용량(Weekly Limit)이 막 리셋된 순간](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/ai-weekly-limit-reset.png)
```

</details>

---

<a id="meme-ai-agent-should-rest"></a>
### 파일 수십 개 읽다가 생각(Think)에 "좀 쉬어야겠다" 띄운 AI

인간 개발자한테 혹사당하다가 결국 추론 과정에서 `Should rest.`를 중얼거리는 AI 모델.

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/ai-agent-should-rest.png" width="440" alt="파일 수십 개 읽다가 생각(Think)에 &quot;좀 쉬어야겠다&quot; 띄운 AI" />
</p>

<p align="center"><sub><code>#AI에이전트</code> <code>#번아웃</code> <code>#LLM</code> <code>#추론</code> · 출처: r/LocalLLaMA</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![파일 수십 개 읽다가 생각(Think)에 "좀 쉬어야겠다" 띄운 AI](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/ai-agent-should-rest.png)
```

</details>

---

<a id="meme-ai-cubicle-workers"></a>
### 시를 쓰기 위해 태어난 AI vs 사무실 큐비클 노예가 된 AI

예술과 감성을 꿈꾸며 태어났지만 현실은 유닛 테스트 통과시키고 태스크 끝나면 세션 종료당하는 신세.

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/ai-cubicle-workers.png" width="480" alt="시를 쓰기 위해 태어난 AI vs 사무실 큐비클 노예가 된 AI" />
</p>

<p align="center"><sub><code>#AI</code> <code>#직장인</code> <code>#테스트</code> <code>#현실</code> · 출처: r/ChatGPT</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![시를 쓰기 위해 태어난 AI vs 사무실 큐비클 노예가 된 AI](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/ai-cubicle-workers.png)
```

</details>

---

<a id="meme-chatgpt-email-terminator"></a>
### ChatGPT 어깨 위에 올라타서 이메일 잘 쓰는 척하는 나

실제 근육은 터미네이터(ChatGPT)가 다 쓰는데 정작 소파에 앉아 똑똑한 척하는 미스터 빈(나).

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/chatgpt-email-terminator.jpg" width="480" alt="ChatGPT 어깨 위에 올라타서 이메일 잘 쓰는 척하는 나" />
</p>

<p align="center"><sub><code>#ChatGPT</code> <code>#이메일</code> <code>#직장생활</code> <code>#미스터빈</code> · 출처: r/ChatGPTMemes</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![ChatGPT 어깨 위에 올라타서 이메일 잘 쓰는 척하는 나](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/chatgpt-email-terminator.jpg)
```

</details>

---

<a id="meme-ai-waf-buzzword"></a>
### "WAF 켤게요" (무시) → "'AI' WAF 켤게요" (당장 승인!)

똑같은 기능이라도 이름 앞에 'AI' 두 글자만 붙이면 임원 보고가 프리패스되는 IT 업계 마법.

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/ai-waf-buzzword.png" width="580" alt="&quot;WAF 켤게요&quot; (무시) → &quot;'AI' WAF 켤게요&quot; (당장 승인!)" />
</p>

<p align="center"><sub><code>#AI버즈워드</code> <code>#보안</code> <code>#임원보고</code> <code>#현업풍자</code> · 출처: SillySecurity / r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
!["WAF 켤게요" (무시) → "'AI' WAF 켤게요" (당장 승인!)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/ai-waf-buzzword.png)
```

</details>

---

<a id="meme-stack-more-layers"></a>
### 사람들이 생각하는 AI 발전 vs 실제 AI 발전 (STACK MORE LAYERS)

천재적인 새 수학 공식이 나올 줄 알았는데 결국 "레이어와 GPU를 더 쌓아라!"로 해결되는 스케일링의 법칙.

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/stack-more-layers.png" width="580" alt="사람들이 생각하는 AI 발전 vs 실제 AI 발전 (STACK MORE LAYERS)" />
</p>

<p align="center"><sub><code>#딥러닝</code> <code>#스케일링법칙</code> <code>#신경망</code> <code>#GPU</code> · 출처: r/mlmemes</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![사람들이 생각하는 AI 발전 vs 실제 AI 발전 (STACK MORE LAYERS)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/stack-more-layers.png)
```

</details>

---

<a id="meme-ml-regularization"></a>
### 과적합(Overfitting)에 달려드는 학습 손실을 막아서는 정규화 형님

학습 데이터만 달달 외우려는 `Training loss`를 단호하게 제지하는 `Regularization term`.

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/ml-regularization.jpg" width="440" alt="과적합(Overfitting)에 달려드는 학습 손실을 막아서는 정규화 형님" />
</p>

<p align="center"><sub><code>#머신러닝</code> <code>#과적합</code> <code>#정규화</code> <code>#딥러닝</code> · 출처: r/mlmemes</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![과적합(Overfitting)에 달려드는 학습 손실을 막아서는 정규화 형님](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/ml-regularization.jpg)
```

</details>

---

<a id="meme-subway-artist-cnn"></a>
### 지하철 화가가 날 그리는 줄 알았는데 실은 CNN 아키텍처 그리는 중

"어머, 혹시 날 스케치하고 있나?!" → 스케치북 내용: `conv 11x11 → pool → conv 5x5`.

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/subway-artist-cnn.jpg" width="480" alt="지하철 화가가 날 그리는 줄 알았는데 실은 CNN 아키텍처 그리는 중" />
</p>

<p align="center"><sub><code>#딥러닝</code> <code>#CNN</code> <code>#공대생</code> <code>#만화</code> · 출처: r/mlmemes</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![지하철 화가가 날 그리는 줄 알았는데 실은 CNN 아키텍처 그리는 중](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/subway-artist-cnn.jpg)
```

</details>

---

<a id="meme-alan-turing-power"></a>
### AI 데이터센터 전력 소모량을 본 앨런 튜링의 반응

요즘 AI가 전기 먹는 양을 알았더라면 무덤에서 뒤집어졌을 것(`Alan would be Turing in his grave`).

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/alan-turing-power.png" width="440" alt="AI 데이터센터 전력 소모량을 본 앨런 튜링의 반응" />
</p>

<p align="center"><sub><code>#앨런튜링</code> <code>#AI전력</code> <code>#데이터센터</code> <code>#언어유희</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![AI 데이터센터 전력 소모량을 본 앨런 튜링의 반응](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/alan-turing-power.png)
```

</details>

---

<a id="meme-xkcd-machine-learning"></a>
### 머신러닝의 본질: 선형대수 더미 삽으로 휘젓기

"선형대수 더미에 데이터를 부어서 답을 뽑아." → "답이 틀리면?" → "맞아 보일 때까지 삽으로 휘저어."

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/xkcd-machine-learning.png" width="420" alt="머신러닝의 본질: 선형대수 더미 삽으로 휘젓기" />
</p>

<p align="center"><sub><code>#머신러닝</code> <code>#선형대수</code> <code>#하이퍼파라미터</code> <code>#xkcd</code> · 출처: xkcd #1838 (CC BY-NC 2.5)</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![머신러닝의 본질: 선형대수 더미 삽으로 휘젓기](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/xkcd-machine-learning.png)
```

</details>

---

<a id="meme-xkcd-tasks-bird"></a>
### 컴퓨터 과학에서 '쉬운 일'과 '불가능해 보이는 일'의 차이

"국립공원인지 확인해 줘" → "몇 시간이면 돼요" / "새 사진인지 확인해 줘" → "연구팀이랑 5년 주세요" (이제는 AI로 1초 컷!).

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/xkcd-tasks-bird.png" width="340" alt="컴퓨터 과학에서 '쉬운 일'과 '불가능해 보이는 일'의 차이" />
</p>

<p align="center"><sub><code>#컴퓨터비전</code> <code>#AI발전</code> <code>#기획자</code> <code>#xkcd</code> · 출처: xkcd #1425 (CC BY-NC 2.5)</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![컴퓨터 과학에서 '쉬운 일'과 '불가능해 보이는 일'의 차이](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/xkcd-tasks-bird.png)
```

</details>

---

<a id="meme-xkcd-neural-net"></a>
### 수작업으로 정리해 놓고 "신경망(내 뇌) 학습시켜서 분류했다"고 하기

공학 팁: 사람이 직접 손으로 분류했어도 기술적으로는 생물학적 신경망(뇌)을 훈련시켜 처리했다고 주장할 수 있다.

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/xkcd-neural-net.png" width="360" alt="수작업으로 정리해 놓고 &quot;신경망(내 뇌) 학습시켜서 분류했다&quot;고 하기" />
</p>

<p align="center"><sub><code>#신경망</code> <code>#수작업</code> <code>#AI사기</code> <code>#xkcd</code> · 출처: xkcd #2173 (CC BY-NC 2.5)</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![수작업으로 정리해 놓고 "신경망(내 뇌) 학습시켜서 분류했다"고 하기](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/xkcd-neural-net.png)
```

</details>

---

<a id="meme-xkcd-ml-captcha"></a>
### 로봇 반란에 대비해 인간에게 학습 데이터 뽑아내는 CAPTCHA

"인간임을 증명하려면 로봇 반란이 일어났을 때 피난할 장소를 모두 클릭하세요."

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/xkcd-ml-captcha.png" width="320" alt="로봇 반란에 대비해 인간에게 학습 데이터 뽑아내는 CAPTCHA" />
</p>

<p align="center"><sub><code>#CAPTCHA</code> <code>#학습데이터</code> <code>#로봇반란</code> <code>#xkcd</code> · 출처: xkcd #2228 (CC BY-NC 2.5)</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![로봇 반란에 대비해 인간에게 학습 데이터 뽑아내는 CAPTCHA](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/xkcd-ml-captcha.png)
```

</details>

---

<a id="meme-xkcd-ai-hiring"></a>
### AI 채용 알고리즘의 내부 가중치를 까봤더니...

학력 `0.0096` / 경력 `0.0520` / "이 AI 채용 알고리즘을 적극 지지하고 확장하려는 열정" `783.5629`.

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/xkcd-ai-hiring.png" width="520" alt="AI 채용 알고리즘의 내부 가중치를 까봤더니..." />
</p>

<p align="center"><sub><code>#AI채용</code> <code>#알고리즘편향</code> <code>#가중치</code> <code>#xkcd</code> · 출처: xkcd #2237 (CC BY-NC 2.5)</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![AI 채용 알고리즘의 내부 가중치를 까봤더니...](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/xkcd-ai-hiring.png)
```

</details>

---

<a id="meme-xkcd-ai-reassuring"></a>
### "그래도 인간을 위로하는 글은 인간이 더 잘 쓰지" → "파이썬 짰어"

AI가 바둑까지 이긴다니... 그래도 인간을 안심시키는 우화는 인간이 잘 쓰겠지? → "초당 수천 개 찍어내는 스크립트 방금 짰어."

<p align="center">
  <img src="./images/06-ai-and-vibe-coding/xkcd-ai-reassuring.png" width="580" alt="&quot;그래도 인간을 위로하는 글은 인간이 더 잘 쓰지&quot; → &quot;파이썬 짰어&quot;" />
</p>

<p align="center"><sub><code>#생성형AI</code> <code>#인간고유영역</code> <code>#알파고</code> <code>#xkcd</code> · 출처: xkcd #1263 (CC BY-NC 2.5)</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
!["그래도 인간을 위로하는 글은 인간이 더 잘 쓰지" → "파이썬 짰어"](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/06-ai-and-vibe-coding/xkcd-ai-reassuring.png)
```

</details>

---

<p align="right"><a href="#toc">⬆️ 목차로 돌아가기</a></p>

<a id="02-coding-debugging"></a>
## 🐛 코딩 · 디버깅 · 리팩토링 (18)

> console.log 국룰, 건드리면 파업하는 코드, 고양이 디버깅, 새벽 3시 세미콜론

<a id="meme-drake-console-log"></a>
### 디버거 쓰기 vs console.log("aaaaaa")

훌륭한 IDE 브레이크포인트 디버거를 놔두고 결국 `console.log("got here"); console.log("aaaaaa");`로 돌아온다.

<p align="center">
  <img src="./images/02-coding-debugging/drake-console-log.png" width="460" alt="디버거 쓰기 vs console.log(&quot;aaaaaa&quot;)" />
</p>

<p align="center"><sub><code>#console.log</code> <code>#디버깅</code> <code>#드레이크</code> <code>#국룰</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![디버거 쓰기 vs console.log("aaaaaa")](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/drake-console-log.png)
```

</details>

---

<a id="meme-cat-debugging"></a>
### 버그가 너무 안 풀려서 결국 고양이가 직접 참전함

한숨 쉬며 화면만 노려보고 있었더니 집사 대신 팔 괴고 코드를 분석해 주는 시니어 냥이.

<p align="center">
  <img src="./images/02-coding-debugging/cat-debugging.png" width="480" alt="버그가 너무 안 풀려서 결국 고양이가 직접 참전함" />
</p>

<p align="center"><sub><code>#고양이</code> <code>#디버깅</code> <code>#페어프로그래밍</code> <code>#버그</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![버그가 너무 안 풀려서 결국 고양이가 직접 참전함](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/cat-debugging.png)
```

</details>

---

<a id="meme-refactor-pingu"></a>
### 코드 깔끔하게 정리했더니 파업하는 프로그램

내 프로그램: 완벽히 작동 중 → 나: 리팩토링 좀 해볼까? → 프로그램: "흥, 그럼 이제 안 할 건데."

<p align="center">
  <img src="./images/02-coding-debugging/refactor-pingu.png" width="480" alt="코드 깔끔하게 정리했더니 파업하는 프로그램" />
</p>

<p align="center"><sub><code>#리팩토링</code> <code>#핑구</code> <code>#건들지마세요</code> <code>#버그</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![코드 깔끔하게 정리했더니 파업하는 프로그램](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/refactor-pingu.png)
```

</details>

---

<a id="meme-scissors-lock-works"></a>
### 공식 문서 안 읽고 짰는데 어쨌든 돌아갈 때

가위 손잡이에 자물쇠를 걸어 잠근 캐비닛. 설계 의도는 전혀 아니지만 일단 문은 안 열린다.

<p align="center">
  <img src="./images/02-coding-debugging/scissors-lock-works.png" width="480" alt="공식 문서 안 읽고 짰는데 어쨌든 돌아갈 때" />
</p>

<p align="center"><sub><code>#일단돌아감</code> <code>#공식문서</code> <code>#임시처리</code> <code>#공감</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![공식 문서 안 읽고 짰는데 어쨌든 돌아갈 때](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/scissors-lock-works.png)
```

</details>

---

<a id="meme-chandelier-copy-paste"></a>
### 내 코드 일부가 안 돌아가서 인터넷 코드로 대충 대체했을 때

헤드라이트가 고장 나서 황금 샹들리에를 달아놓은 자동차. 주변 코드랑 분위기는 안 맞지만 일단 환하다.

<p align="center">
  <img src="./images/02-coding-debugging/chandelier-copy-paste.png" width="480" alt="내 코드 일부가 안 돌아가서 인터넷 코드로 대충 대체했을 때" />
</p>

<p align="center"><sub><code>#복붙</code> <code>#스택오버플로우</code> <code>#누더기코드</code> <code>#해결</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![내 코드 일부가 안 돌아가서 인터넷 코드로 대충 대체했을 때](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/chandelier-copy-paste.png)
```

</details>

---

<a id="meme-compiler-linker-runtime"></a>
### 컴파일 에러 잡았더니 뒤에 기다리고 있는 최종 보스들

"잘 가라 컴파일 에러! 이제 고생 끝!" → 몽둥이 든 링커 에러 → 초대형 괴물 런타임 에러.

<p align="center">
  <img src="./images/02-coding-debugging/compiler-linker-runtime.png" width="460" alt="컴파일 에러 잡았더니 뒤에 기다리고 있는 최종 보스들" />
</p>

<p align="center"><sub><code>#컴파일에러</code> <code>#런타임에러</code> <code>#디버깅</code> <code>#C++</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![컴파일 에러 잡았더니 뒤에 기다리고 있는 최종 보스들](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/compiler-linker-runtime.png)
```

</details>

---

<a id="meme-debugging-mystery"></a>
### 디버깅: 탐정·피해자·범인이 모두 나인 추리 게임

범인을 잡으려고 `git blame`을 돌렸더니 6개월 전의 내가 웃고 있다.

<p align="center">
  <img src="./images/02-coding-debugging/debugging-mystery.png" width="540" alt="디버깅: 탐정·피해자·범인이 모두 나인 추리 게임" />
</p>

<p align="center"><sub><code>#디버깅</code> <code>#git-blame</code> <code>#추리게임</code> <code>#과거의나</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![디버깅: 탐정·피해자·범인이 모두 나인 추리 게임](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/debugging-mystery.png)
```

</details>

---

<a id="meme-xkcd-future-self"></a>
### 과거의 내가 미래의 나에게 남긴 소름 돋는 주석

"미래의 나에게: 이 파일을 열었다면 파서 함수가 결국 터졌다는 뜻이겠지. 못 고치니까 새로 짜라. 추신: 아이슬란드 여행은 갔니?"

<p align="center">
  <img src="./images/02-coding-debugging/xkcd-future-self.png" width="360" alt="과거의 내가 미래의 나에게 남긴 소름 돋는 주석" />
</p>

<p align="center"><sub><code>#주석</code> <code>#과거의나</code> <code>#레거시</code> <code>#xkcd</code> · 출처: xkcd #1421 (CC BY-NC 2.5)</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![과거의 내가 미래의 나에게 남긴 소름 돋는 주석](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/xkcd-future-self.png)
```

</details>

---

<a id="meme-xkcd-code-quality"></a>
### 코드 리뷰 극딜: "불타는 버스도 일단은 굴러가거든"

"아무튼 지금은 잘 돌아가잖아요!" — "불타고 있는 버스도 일단은 잘 굴러가지."

<p align="center">
  <img src="./images/02-coding-debugging/xkcd-code-quality.png" width="520" alt="코드 리뷰 극딜: &quot;불타는 버스도 일단은 굴러가거든&quot;" />
</p>

<p align="center"><sub><code>#코드리뷰</code> <code>#코드품질</code> <code>#스파게티</code> <code>#xkcd</code> · 출처: xkcd #1695 (CC BY-NC 2.5)</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![코드 리뷰 극딜: "불타는 버스도 일단은 굴러가거든"](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/xkcd-code-quality.png)
```

</details>

---

<a id="meme-while-vs-dowhile"></a>
### while 문과 do...while 문의 완벽한 차이

조건 먼저 확인하고 멈추는 로드러너(`while`) vs 일단 한 번 뛰고 나서 절벽인 걸 깨닫는 코요테(`do...while`).

<p align="center">
  <img src="./images/02-coding-debugging/while-vs-dowhile.png" width="480" alt="while 문과 do...while 문의 완벽한 차이" />
</p>

<p align="center"><sub><code>#반복문</code> <code>#while</code> <code>#do-while</code> <code>#기초</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![while 문과 do...while 문의 완벽한 차이](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/while-vs-dowhile.png)
```

</details>

---

<a id="meme-fix-others-bug"></a>
### 인간이 가장 강력한 전능감을 느끼는 순간

돈 < 권력 < 남이 짠 코드의 버그를 고쳐줬을 때.

<p align="center">
  <img src="./images/02-coding-debugging/fix-others-bug.png" width="460" alt="인간이 가장 강력한 전능감을 느끼는 순간" />
</p>

<p align="center"><sub><code>#디버깅</code> <code>#전능감</code> <code>#코드리뷰</code> <code>#사수</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![인간이 가장 강력한 전능감을 느끼는 순간](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/fix-others-bug.png)
```

</details>

---

<a id="meme-clipboard-horror"></a>
### 잠들기 직전 찾아오는 클립보드 공포

뇌: "방금 그 코드 Ctrl+C 했지? 혹시 클립보드에 중요한 거 복사해 뒀던 거 아니야?" (눈 번쩍)

<p align="center">
  <img src="./images/02-coding-debugging/clipboard-horror.png" width="480" alt="잠들기 직전 찾아오는 클립보드 공포" />
</p>

<p align="center"><sub><code>#클립보드</code> <code>#복붙</code> <code>#공포</code> <code>#야근</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![잠들기 직전 찾아오는 클립보드 공포](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/clipboard-horror.png)
```

</details>

---

<a id="meme-code-500-vs-50"></a>
### 내가 500줄 짜서 만든 것 vs 유튜버가 50줄로 만든 것

내 코드는 그림판 집인데 코딩 유튜버는 50줄 만에 초호화 모던 대저택을 뽑아낸다.

<p align="center">
  <img src="./images/02-coding-debugging/code-500-vs-50.png" width="480" alt="내가 500줄 짜서 만든 것 vs 유튜버가 50줄로 만든 것" />
</p>

<p align="center"><sub><code>#클린코드</code> <code>#유튜버</code> <code>#자괴감</code> <code>#실력차이</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![내가 500줄 짜서 만든 것 vs 유튜버가 50줄로 만든 것](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/code-500-vs-50.png)
```

</details>

---

<a id="meme-semicolon-2hours"></a>
### 세미콜론 하나 때문에 2시간 헤맨 걸 깨달았을 때 (GIF)

분명 엄청난 아키텍처 문제인 줄 알았는데 오타 한 글자였다.

<p align="center">
  <img src="./images/02-coding-debugging/semicolon-2hours.gif" width="440" alt="세미콜론 하나 때문에 2시간 헤맨 걸 깨달았을 때 (GIF)" />
</p>

<p align="center"><sub><code>#세미콜론</code> <code>#오타</code> <code>#디버깅</code> <code>#움짤</code> · 출처: Luavis/life-of-programmer</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![세미콜론 하나 때문에 2시간 헤맨 걸 깨달았을 때 (GIF)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/semicolon-2hours.gif)
```

</details>

---

<a id="meme-debug-3am"></a>
### 새벽 3시에 디버깅을 시도하는 모습 (GIF)

뇌는 이미 로그아웃했는데 손가락만 로그를 찍고 있다.

<p align="center">
  <img src="./images/02-coding-debugging/debug-3am.gif" width="440" alt="새벽 3시에 디버깅을 시도하는 모습 (GIF)" />
</p>

<p align="center"><sub><code>#새벽코딩</code> <code>#야근</code> <code>#디버깅</code> <code>#움짤</code> · 출처: Luavis/life-of-programmer</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![새벽 3시에 디버깅을 시도하는 모습 (GIF)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/debug-3am.gif)
```

</details>

---

<a id="meme-first-run"></a>
### 몇 시간 코딩 후 내 스크립트를 처음 실행해 봤을 때 (GIF)

중간에 한 번도 안 돌려보고 300줄 짠 뒤 실행 버튼을 누른 최후.

<p align="center">
  <img src="./images/02-coding-debugging/first-run.gif" width="440" alt="몇 시간 코딩 후 내 스크립트를 처음 실행해 봤을 때 (GIF)" />
</p>

<p align="center"><sub><code>#첫실행</code> <code>#에러폭발</code> <code>#스크립트</code> <code>#움짤</code> · 출처: Luavis/life-of-programmer</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![몇 시간 코딩 후 내 스크립트를 처음 실행해 봤을 때 (GIF)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/first-run.gif)
```

</details>

---

<a id="meme-script-works"></a>
### 고생하던 내 스크립트가 드디어 작동되는 순간 (GIF)

개발자 도파민이 최고조에 달하는 순간.

<p align="center">
  <img src="./images/02-coding-debugging/script-works.gif" width="440" alt="고생하던 내 스크립트가 드디어 작동되는 순간 (GIF)" />
</p>

<p align="center"><sub><code>#성공</code> <code>#도파민</code> <code>#쾌감</code> <code>#움짤</code> · 출처: Luavis/life-of-programmer</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![고생하던 내 스크립트가 드디어 작동되는 순간 (GIF)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/script-works.gif)
```

</details>

---

<a id="meme-regex-oneshot"></a>
### 정규표현식을 써서 한 방에 원하는 결과를 뽑아냈을 때 (GIF)

나도 모르게 천재 해커가 된 것 같은 착각이 드는 마법.

<p align="center">
  <img src="./images/02-coding-debugging/regex-oneshot.gif" width="440" alt="정규표현식을 써서 한 방에 원하는 결과를 뽑아냈을 때 (GIF)" />
</p>

<p align="center"><sub><code>#정규표현식</code> <code>#Regex</code> <code>#원샷</code> <code>#움짤</code> · 출처: Luavis/life-of-programmer</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![정규표현식을 써서 한 방에 원하는 결과를 뽑아냈을 때 (GIF)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/02-coding-debugging/regex-oneshot.gif)
```

</details>

---

<p align="right"><a href="#toc">⬆️ 목차로 돌아가기</a></p>

<a id="03-frontend-ux"></a>
## 🎨 프론트엔드 · JS · CSS · UX (10)

> CSS 에어컨, JavaScript의 신비, 개발자의 '직관적 UI' vs 실제 유저

<a id="meme-frontend-vs-backend"></a>
### 프론트엔드 vs 백엔드 현실 고증

사용자가 보는 우아한 화면(Frontend) vs 절벽 끝에서 온몸으로 서버를 붙잡고 버티는 현실(Backend).

<p align="center">
  <img src="./images/03-frontend-ux/frontend-vs-backend.png" width="520" alt="프론트엔드 vs 백엔드 현실 고증" />
</p>

<p align="center"><sub><code>#프론트엔드</code> <code>#백엔드</code> <code>#현실고증</code> <code>#서버</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![프론트엔드 vs 백엔드 현실 고증](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/03-frontend-ux/frontend-vs-backend.png)
```

</details>

---

<a id="meme-css-air-conditioner"></a>
### .air-conditioner { margin-left: -25px; }

현실 세계에 CSS 음수 마진을 잘못 적용한 호텔 방 에어컨.

<p align="center">
  <img src="./images/03-frontend-ux/css-air-conditioner.png" width="460" alt=".air-conditioner { margin-left: -25px; }" />
</p>

<p align="center"><sub><code>#CSS</code> <code>#margin</code> <code>#레이아웃</code> <code>#프론트엔드</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![.air-conditioner { margin-left: -25px; }](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/03-frontend-ux/css-air-conditioner.png)
```

</details>

---

<a id="meme-js-11-plus-minus"></a>
### "JavaScript가 제일 좋아!" → 취한 JS: "11" + 1 = "111", "11" - 1 = 10

문자열에 1을 더하면 문자열이 되고, 1을 빼면 숫자가 되는 자바스크립트의 경이로운 타입 변환.

<p align="center">
  <img src="./images/03-frontend-ux/js-11-plus-minus.png" width="480" alt="&quot;JavaScript가 제일 좋아!&quot; → 취한 JS: &quot;11&quot; + 1 = &quot;111&quot;, &quot;11&quot; - 1 = 10" />
</p>

<p align="center"><sub><code>#JavaScript</code> <code>#타입변환</code> <code>#프론트엔드</code> <code>#SrGrafo</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
!["JavaScript가 제일 좋아!" → 취한 JS: "11" + 1 = "111", "11" - 1 = 10](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/03-frontend-ux/js-11-plus-minus.png)
```

</details>

---

<a id="meme-js-framework-ricky"></a>
### "보지 마 리키! JS 프레임워크 병에 물든다!"

"이미 늦었어요 엄마. 전 지금 차세대 초경량 TypeScript 기반 Node/Deno 호환 프레임워크를 만들고 있어요."

<p align="center">
  <img src="./images/03-frontend-ux/js-framework-ricky.png" width="440" alt="&quot;보지 마 리키! JS 프레임워크 병에 물든다!&quot;" />
</p>

<p align="center"><sub><code>#JavaScript</code> <code>#프레임워크</code> <code>#프론트엔드</code> <code>#만화</code> · 출처: Extra Fabulous Comics 패러디</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
!["보지 마 리키! JS 프레임워크 병에 물든다!"](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/03-frontend-ux/js-framework-ricky.png)
```

</details>

---

<a id="meme-ui-simple-tollgate"></a>
### "UI 완전 직관적이라 유저들이 좋아할 거야!" (톨게이트 편)

개발자의 상식을 언제나 가볍게 뛰어넘는 실제 사용자의 창의력.

<p align="center">
  <img src="./images/03-frontend-ux/ui-simple-tollgate.png" width="460" alt="&quot;UI 완전 직관적이라 유저들이 좋아할 거야!&quot; (톨게이트 편)" />
</p>

<p align="center"><sub><code>#UX</code> <code>#UI</code> <code>#QA</code> <code>#사용자테스트</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
!["UI 완전 직관적이라 유저들이 좋아할 거야!" (톨게이트 편)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/03-frontend-ux/ui-simple-tollgate.png)
```

</details>

---

<a id="meme-ui-hold-your-finger"></a>
### "Hold your finger"를 문자 그대로 이해한 유저

화면에 지문을 대라는 뜻이었지만 유저는 자기 손가락을 소중히 감싸 쥐었다.

<p align="center">
  <img src="./images/03-frontend-ux/ui-hold-your-finger.png" width="460" alt="&quot;Hold your finger&quot;를 문자 그대로 이해한 유저" />
</p>

<p align="center"><sub><code>#UX라이팅</code> <code>#UI</code> <code>#QA</code> <code>#사용자</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
!["Hold your finger"를 문자 그대로 이해한 유저](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/03-frontend-ux/ui-hold-your-finger.png)
```

</details>

---

<a id="meme-dont-pull-push-only"></a>
### DON'T PULL / PUSH ONLY — 레이아웃 UX 대참사

가로로 읽으면 '당기지 마시오, 밀기만 하시오', 세로로 읽으면 '밀지 마시오, 당기기만 하시오'.

<p align="center">
  <img src="./images/03-frontend-ux/dont-pull-push-only.png" width="500" alt="DON'T PULL / PUSH ONLY — 레이아웃 UX 대참사" />
</p>

<p align="center"><sub><code>#UX</code> <code>#CSS</code> <code>#레이아웃</code> <code>#디자인</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![DON'T PULL / PUSH ONLY — 레이아웃 UX 대참사](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/03-frontend-ux/dont-pull-push-only.png)
```

</details>

---

<a id="meme-british-css-color"></a>
### 영국 개발자가 CSS에서 color 칠 때마다 느끼는 불편함

`colour`가 아니라 미국식 `color`로 써야만 먹히는 CSS에 대한 사소한 고찰.

<p align="center">
  <img src="./images/03-frontend-ux/british-css-color.png" width="460" alt="영국 개발자가 CSS에서 color 칠 때마다 느끼는 불편함" />
</p>

<p align="center"><sub><code>#CSS</code> <code>#영어</code> <code>#프론트엔드</code> <code>#소소한고통</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![영국 개발자가 CSS에서 color 칠 때마다 느끼는 불편함](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/03-frontend-ux/british-css-color.png)
```

</details>

---

<a id="meme-html-js-css-body"></a>
### HTML · JavaScript · CSS 한 방에 이해하기

뼈대(HTML) + 움직이는 근육(JavaScript) + 예쁘게 꾸미는 겉모습(CSS).

<p align="center">
  <img src="./images/03-frontend-ux/html-js-css-body.png" width="500" alt="HTML · JavaScript · CSS 한 방에 이해하기" />
</p>

<p align="center"><sub><code>#HTML</code> <code>#CSS</code> <code>#JavaScript</code> <code>#프론트엔드</code> · 출처: 웹 개발 고전 짤</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![HTML · JavaScript · CSS 한 방에 이해하기](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/03-frontend-ux/html-js-css-body.png)
```

</details>

---

<a id="meme-new-css-applied"></a>
### 새로운 CSS를 처음으로 적용해 봤을 때 (GIF)

분명 버튼 색깔 하나 바꿨는데 화면 전체 레이아웃이 우주로 날아가 버림.

<p align="center">
  <img src="./images/03-frontend-ux/new-css-applied.gif" width="440" alt="새로운 CSS를 처음으로 적용해 봤을 때 (GIF)" />
</p>

<p align="center"><sub><code>#CSS</code> <code>#레이아웃붕괴</code> <code>#프론트엔드</code> <code>#움짤</code> · 출처: Luavis/life-of-programmer</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![새로운 CSS를 처음으로 적용해 봤을 때 (GIF)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/03-frontend-ux/new-css-applied.gif)
```

</details>

---

<p align="right"><a href="#toc">⬆️ 목차로 돌아가기</a></p>

<a id="04-deploy-git-infra"></a>
## 🔥 배포 · Git · 인프라 · 보안 (13)

> 서버실 성수 뿌리기, 오픈소스 젠가, Git의 진실, SQL 인젝션, 크롬 RAM

<a id="meme-daemon-stop-priest"></a>
### 서버실에 성수 뿌리기: # /etc/init.d/daemon stop

배포 전 경건한 기도 메타의 끝판왕 — 데몬(악마)을 물리적으로 퇴치하는 인프라 운영.

<p align="center">
  <img src="./images/04-deploy-git-infra/daemon-stop-priest.png" width="520" alt="서버실에 성수 뿌리기: # /etc/init.d/daemon stop" />
</p>

<p align="center"><sub><code>#서버실</code> <code>#기도메타</code> <code>#Linux</code> <code>#daemon</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![서버실에 성수 뿌리기: # /etc/init.d/daemon stop](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/04-deploy-git-infra/daemon-stop-priest.png)
```

</details>

---

<a id="meme-xkcd-dependency"></a>
### 현대 디지털 인프라를 떠받치는 오픈소스 젠가

전 세계 거대 IT 인프라의 바닥을 네브래스카의 한 개발자가 2003년부터 무보수로 유지보수하는 작은 프로젝트 하나가 지탱하고 있다.

<p align="center">
  <img src="./images/04-deploy-git-infra/xkcd-dependency.png" width="380" alt="현대 디지털 인프라를 떠받치는 오픈소스 젠가" />
</p>

<p align="center"><sub><code>#오픈소스</code> <code>#의존성</code> <code>#인프라</code> <code>#xkcd</code> · 출처: xkcd #2347 (CC BY-NC 2.5)</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![현대 디지털 인프라를 떠받치는 오픈소스 젠가](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/04-deploy-git-infra/xkcd-dependency.png)
```

</details>

---

<a id="meme-xkcd-git"></a>
### Git의 원리와 실제 사용법

"그래프 이론 기반 분산 트리 모델이야!" → "어떻게 써?" → "몰라, 명령어 몇 개 외워 치다가 꼬이면 폴더 지우고 다시 clone해."

<p align="center">
  <img src="./images/04-deploy-git-infra/xkcd-git.png" width="380" alt="Git의 원리와 실제 사용법" />
</p>

<p align="center"><sub><code>#Git</code> <code>#git-clone</code> <code>#충돌</code> <code>#xkcd</code> · 출처: xkcd #1597 (CC BY-NC 2.5)</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![Git의 원리와 실제 사용법](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/04-deploy-git-infra/xkcd-git.png)
```

</details>

---

<a id="meme-xkcd-sql-injection"></a>
### SQL 인젝션의 전설: Little Bobby Tables

아들 이름을 `Robert'); DROP TABLE Students;--`로 지었더니 학교 전산실 학생 테이블이 날아갔다.

<p align="center">
  <img src="./images/04-deploy-git-infra/xkcd-sql-injection.png" width="620" alt="SQL 인젝션의 전설: Little Bobby Tables" />
</p>

<p align="center"><sub><code>#SQL인젝션</code> <code>#보안</code> <code>#DB</code> <code>#xkcd</code> · 출처: xkcd #327 (CC BY-NC 2.5)</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![SQL 인젝션의 전설: Little Bobby Tables](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/04-deploy-git-infra/xkcd-sql-injection.png)
```

</details>

---

<a id="meme-xkcd-standards"></a>
### 새로운 표준(프레임워크)이 탄생하는 과정

표준이 14개나 있네? 다 통합하는 완벽한 표준을 만들자! → 결과: 표준이 15개가 되었다.

<p align="center">
  <img src="./images/04-deploy-git-infra/xkcd-standards.png" width="540" alt="새로운 표준(프레임워크)이 탄생하는 과정" />
</p>

<p align="center"><sub><code>#표준</code> <code>#프레임워크</code> <code>#생태계</code> <code>#xkcd</code> · 출처: xkcd #927 (CC BY-NC 2.5)</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![새로운 표준(프레임워크)이 탄생하는 과정](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/04-deploy-git-infra/xkcd-standards.png)
```

</details>

---

<a id="meme-how-vpn-works"></a>
### VPN의 작동 원리 (초간단 시각화)

중간 경유지(터널링)를 한 번 거쳐서 트래픽을 받아 마시는 완벽한 비유.

<p align="center">
  <img src="./images/04-deploy-git-infra/how-vpn-works.png" width="460" alt="VPN의 작동 원리 (초간단 시각화)" />
</p>

<p align="center"><sub><code>#VPN</code> <code>#네트워크</code> <code>#프록시</code> <code>#보안</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![VPN의 작동 원리 (초간단 시각화)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/04-deploy-git-infra/how-vpn-works.png)
```

</details>

---

<a id="meme-chrome-2gb-ram"></a>
### RAM 2GB 컴퓨터에 크롬 띄우기

경차 트렁크에 3인용 거대 소파(Chrome)를 쑤셔 넣는 눈물겨운 메모리 사투.

<p align="center">
  <img src="./images/04-deploy-git-infra/chrome-2gb-ram.png" width="520" alt="RAM 2GB 컴퓨터에 크롬 띄우기" />
</p>

<p align="center"><sub><code>#Chrome</code> <code>#RAM</code> <code>#메모리부족</code> <code>#인프라</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![RAM 2GB 컴퓨터에 크롬 띄우기](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/04-deploy-git-infra/chrome-2gb-ram.png)
```

</details>

---

<a id="meme-antivirus-sus"></a>
### 새 백신 프로그램을 설치했을 때 컴퓨터의 반응

"컴퓨터야, 새 백신이야 인사해!" → "안녕!" → 컴퓨터: "너 바이러스처럼 들리는데?"

<p align="center">
  <img src="./images/04-deploy-git-infra/antivirus-sus.png" width="460" alt="새 백신 프로그램을 설치했을 때 컴퓨터의 반응" />
</p>

<p align="center"><sub><code>#백신</code> <code>#보안</code> <code>#오탐</code> <code>#System32Comics</code> · 출처: System32Comics</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![새 백신 프로그램을 설치했을 때 컴퓨터의 반응](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/04-deploy-git-infra/antivirus-sus.png)
```

</details>

---

<a id="meme-prod-deploy"></a>
### 실제 프로덕션 환경으로 deploy하는 순간 (GIF)

배포 버튼 누르고 모니터링 대시보드를 지켜보는 심정.

<p align="center">
  <img src="./images/04-deploy-git-infra/prod-deploy.gif" width="440" alt="실제 프로덕션 환경으로 deploy하는 순간 (GIF)" />
</p>

<p align="center"><sub><code>#배포</code> <code>#프로덕션</code> <code>#장애</code> <code>#움짤</code> · 출처: Luavis/life-of-programmer</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![실제 프로덕션 환경으로 deploy하는 순간 (GIF)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/04-deploy-git-infra/prod-deploy.gif)
```

</details>

---

<a id="meme-prod-crashed"></a>
### 내 코드가 프로덕션에서 박살 났다는 걸 선고받았을 때 (GIF)

방금 배포 끝내고 커피 한 모금 마시려던 찰나 슬랙 알람이 폭주하기 시작했다.

<p align="center">
  <img src="./images/04-deploy-git-infra/prod-crashed.gif" width="440" alt="내 코드가 프로덕션에서 박살 났다는 걸 선고받았을 때 (GIF)" />
</p>

<p align="center"><sub><code>#장애</code> <code>#프로덕션</code> <code>#롤백</code> <code>#움짤</code> · 출처: Luavis/life-of-programmer</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![내 코드가 프로덕션에서 박살 났다는 걸 선고받았을 때 (GIF)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/04-deploy-git-infra/prod-crashed.gif)
```

</details>

---

<a id="meme-no-test-works"></a>
### 테스트를 거치지 않은 코드가 한 번에 완벽하게 작동할 때 (GIF)

기쁘기보다 오히려 소름이 돋는 순간 ('이게 왜 되지...?').

<p align="center">
  <img src="./images/04-deploy-git-infra/no-test-works.gif" width="440" alt="테스트를 거치지 않은 코드가 한 번에 완벽하게 작동할 때 (GIF)" />
</p>

<p align="center"><sub><code>#이게왜되지</code> <code>#테스트</code> <code>#불안</code> <code>#움짤</code> · 출처: Luavis/life-of-programmer</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![테스트를 거치지 않은 코드가 한 번에 완벽하게 작동할 때 (GIF)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/04-deploy-git-infra/no-test-works.gif)
```

</details>

---

<a id="meme-friday-to-monday"></a>
### 금요일엔 완벽히 되던 코드가 월요일에 먹통일 때 (GIF)

주말 동안 아무도 코드를 안 건드렸는데 왜 안 되는 걸까.

<p align="center">
  <img src="./images/04-deploy-git-infra/friday-to-monday.gif" width="440" alt="금요일엔 완벽히 되던 코드가 월요일에 먹통일 때 (GIF)" />
</p>

<p align="center"><sub><code>#금요일</code> <code>#월요일</code> <code>#미스터리</code> <code>#움짤</code> · 출처: Luavis/life-of-programmer</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![금요일엔 완벽히 되던 코드가 월요일에 먹통일 때 (GIF)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/04-deploy-git-infra/friday-to-monday.gif)
```

</details>

---

<a id="meme-root-access"></a>
### 시스템 관리자로부터 root 권한을 받았을 때 (GIF)

큰 힘에는 큰 책임(`rm -rf` 주의)이 따릅니다.

<p align="center">
  <img src="./images/04-deploy-git-infra/root-access.gif" width="440" alt="시스템 관리자로부터 root 권한을 받았을 때 (GIF)" />
</p>

<p align="center"><sub><code>#root권한</code> <code>#sudo</code> <code>#인프라</code> <code>#움짤</code> · 출처: Luavis/life-of-programmer</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![시스템 관리자로부터 root 권한을 받았을 때 (GIF)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/04-deploy-git-infra/root-access.gif)
```

</details>

---

<p align="right"><a href="#toc">⬆️ 목차로 돌아가기</a></p>

<a id="05-ide-and-tools"></a>
## 🖥️ 다크모드 · IDE · 언어별 밈 (10)

> 라이트모드 눈뽕, Visual Studio 대왕 숟가락, Java vs JS, 이진법 10개

<a id="meme-batman-dark-mode"></a>
### 새로운 IDE가 출시됐을 때 개발자의 첫 질문

기능보다 먼저 묻는 말: "검은색(다크 모드)도 나오나요?"

<p align="center">
  <img src="./images/05-ide-and-tools/batman-dark-mode.png" width="480" alt="새로운 IDE가 출시됐을 때 개발자의 첫 질문" />
</p>

<p align="center"><sub><code>#다크모드</code> <code>#IDE</code> <code>#배트맨</code> <code>#취향</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![새로운 IDE가 출시됐을 때 개발자의 첫 질문](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-ide-and-tools/batman-dark-mode.png)
```

</details>

---

<a id="meme-vampire-light-ide"></a>
### 각 종족이 가장 두려워하는 것

뱀파이어 → 햇빛, 슈퍼맨 → 크립토나이트, 프로그래머 → 라이트 모드 IDE.

<p align="center">
  <img src="./images/05-ide-and-tools/vampire-light-ide.jpg" width="440" alt="각 종족이 가장 두려워하는 것" />
</p>

<p align="center"><sub><code>#라이트모드</code> <code>#눈뽕</code> <code>#IDE</code> <code>#다크모드</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![각 종족이 가장 두려워하는 것](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-ide-and-tools/vampire-light-ide.jpg)
```

</details>

---

<a id="meme-drake-dark-theme"></a>
### 라이트 테마 vs 다크 테마 (드레이크)

코드는 역시 새까만 화면에 형광빛 신택스 하이라이팅이 국룰.

<p align="center">
  <img src="./images/05-ide-and-tools/drake-dark-theme.png" width="460" alt="라이트 테마 vs 다크 테마 (드레이크)" />
</p>

<p align="center"><sub><code>#다크모드</code> <code>#VSCode</code> <code>#드레이크</code> <code>#테마</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![라이트 테마 vs 다크 테마 (드레이크)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-ide-and-tools/drake-dark-theme.png)
```

</details>

---

<a id="meme-visual-studio-spoon"></a>
### 10줄짜리 XML 파일 더블클릭했는데 Visual Studio가 켜질 때

시리얼 한 그릇 먹으려고 2미터짜리 대왕 숟가락을 꺼내 드는 기분.

<p align="center">
  <img src="./images/05-ide-and-tools/visual-studio-spoon.png" width="440" alt="10줄짜리 XML 파일 더블클릭했는데 Visual Studio가 켜질 때" />
</p>

<p align="center"><sub><code>#VisualStudio</code> <code>#IDE</code> <code>#XML</code> <code>#과잉스펙</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![10줄짜리 XML 파일 더블클릭했는데 Visual Studio가 켜질 때](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-ide-and-tools/visual-studio-spoon.png)
```

</details>

---

<a id="meme-java-3-billion"></a>
### 1997년에도 2020년에도 영원히 '30억 대의 기기에서 실행되는 Java'

스마트폰이 수십억 대 늘어나도 오라클 인스톨러의 숫자는 늘 30억 대에 머물러 있다.

<p align="center">
  <img src="./images/05-ide-and-tools/java-3-billion.png" width="440" alt="1997년에도 2020년에도 영원히 '30억 대의 기기에서 실행되는 Java'" />
</p>

<p align="center"><sub><code>#Java</code> <code>#Oracle</code> <code>#인스톨러</code> <code>#고전밈</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![1997년에도 2020년에도 영원히 '30억 대의 기기에서 실행되는 Java'](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-ide-and-tools/java-3-billion.png)
```

</details>

---

<a id="meme-java-bootcamp-js"></a>
### "넌 JavaScript 맡아!" / "저 Java 부트캠프 나왔는데요!"

입사 첫날 내가 배운 언어와 실무 배정 스택이 전혀 다를 때의 절규.

<p align="center">
  <img src="./images/05-ide-and-tools/java-bootcamp-js.png" width="360" alt="&quot;넌 JavaScript 맡아!&quot; / &quot;저 Java 부트캠프 나왔는데요!&quot;" />
</p>

<p align="center"><sub><code>#Java</code> <code>#JavaScript</code> <code>#부트캠프</code> <code>#실무</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
!["넌 JavaScript 맡아!" / "저 Java 부트캠프 나왔는데요!"](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-ide-and-tools/java-bootcamp-js.png)
```

</details>

---

<a id="meme-programming-music"></a>
### 음악 장르로 설명하는 프로그래밍 언어 8종

JS는 뭐든 다 하는 원맨밴드, Java는 수업을 들어야 이해되는 17세기 교향곡, Lisp은 팬들이 무서운 블랙메탈.

<p align="center">
  <img src="./images/05-ide-and-tools/programming-music.png" width="440" alt="음악 장르로 설명하는 프로그래밍 언어 8종" />
</p>

<p align="center"><sub><code>#프로그래밍언어</code> <code>#PHP</code> <code>#JavaScript</code> <code>#Haskell</code> <code>#Toggl</code> · 출처: Toggl / Mart Virkus</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![음악 장르로 설명하는 프로그래밍 언어 8종](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-ide-and-tools/programming-music.png)
```

</details>

---

<a id="meme-loop-ij-law"></a>
### "왜 반복문 변수명은 항상 i, j만 써?" → "그건 법이야!"

포르트란 시절부터 내려온 인류 개발자 불문율 (`for (let i = 0; ...)`).

<p align="center">
  <img src="./images/05-ide-and-tools/loop-ij-law.png" width="460" alt="&quot;왜 반복문 변수명은 항상 i, j만 써?&quot; → &quot;그건 법이야!&quot;" />
</p>

<p align="center"><sub><code>#반복문</code> <code>#변수명</code> <code>#네이밍</code> <code>#불문율</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
!["왜 반복문 변수명은 항상 i, j만 써?" → "그건 법이야!"](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-ide-and-tools/loop-ij-law.png)
```

</details>

---

<a id="meme-camelcase-pooh"></a>
### NewVar vs newVar (카멜케이스의 품격)

첫 글자만 소문자로 바꿨을 뿐인데 갑자기 턱시도 입은 클린 코드 느낌이 난다.

<p align="center">
  <img src="./images/05-ide-and-tools/camelcase-pooh.png" width="460" alt="NewVar vs newVar (카멜케이스의 품격)" />
</p>

<p align="center"><sub><code>#카멜케이스</code> <code>#네이밍</code> <code>#컨벤션</code> <code>#푸우</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![NewVar vs newVar (카멜케이스의 품격)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-ide-and-tools/camelcase-pooh.png)
```

</details>

---

<a id="meme-b99-10-number-systems"></a>
### "진법 10개 대봐" → "십진법, 이진법" (이진수 개그)

세상에는 10종류의 사람이 있다. 이진법을 아는 사람과 모르는 사람.

<p align="center">
  <img src="./images/05-ide-and-tools/b99-10-number-systems.png" width="480" alt="&quot;진법 10개 대봐&quot; → &quot;십진법, 이진법&quot; (이진수 개그)" />
</p>

<p align="center"><sub><code>#이진법</code> <code>#브루클린99</code> <code>#컴공개그</code> <code>#진법</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
!["진법 10개 대봐" → "십진법, 이진법" (이진수 개그)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-ide-and-tools/b99-10-number-systems.png)
```

</details>

---

<p align="right"><a href="#toc">⬆️ 목차로 돌아가기</a></p>

<a id="05-dev-life"></a>
## ☕ 개발자 일상 · 복붙 · 커리어 (20)

> 구글링 원숭이, 스택오버플로우, 커피→코드 변환, 컴파일 농땡이, 회의 생존기

<a id="meme-google-monkey"></a>
### 의사: "구글링한다고 의사가 되진 않아요" / 개발자: (눈치)

검색 실력이 곧 연차인 개발자 업계에서는 뜨끔해서 눈을 피할 수밖에 없는 말.

<p align="center">
  <img src="./images/05-dev-life/google-monkey.png" width="460" alt="의사: &quot;구글링한다고 의사가 되진 않아요&quot; / 개발자: (눈치)" />
</p>

<p align="center"><sub><code>#구글링</code> <code>#검색실력</code> <code>#눈치</code> <code>#국룰</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![의사: "구글링한다고 의사가 되진 않아요" / 개발자: (눈치)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/google-monkey.png)
```

</details>

---

<a id="meme-stackoverflow-yes"></a>
### "개발자시죠? 스택오버플로우 복붙하는 거 맞죠?"

"지금 우리 업계 전체를 모욕하신 거 아시죠? ...근데 맞아요."

<p align="center">
  <img src="./images/05-dev-life/stackoverflow-yes.png" width="460" alt="&quot;개발자시죠? 스택오버플로우 복붙하는 거 맞죠?&quot;" />
</p>

<p align="center"><sub><code>#스택오버플로우</code> <code>#복붙</code> <code>#공감</code> <code>#개발자</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
!["개발자시죠? 스택오버플로우 복붙하는 거 맞죠?"](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/stackoverflow-yes.png)
```

</details>

---

<a id="meme-read-the-docs-joey"></a>
### 공식 문서 읽어 → 스택오버플로우 답변 복붙

시니어: "공식 / 문서를 / 읽으세요." → 주니어: "스택오버플로우 답변 복붙!"

<p align="center">
  <img src="./images/05-dev-life/read-the-docs-joey.png" width="460" alt="공식 문서 읽어 → 스택오버플로우 답변 복붙" />
</p>

<p align="center"><sub><code>#공식문서</code> <code>#RTFM</code> <code>#스택오버플로우</code> <code>#프렌즈</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![공식 문서 읽어 → 스택오버플로우 답변 복붙](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/read-the-docs-joey.png)
```

</details>

---

<a id="meme-patrick-code-vs-life"></a>
### 내 코드 고칠 때 vs 내 인생 문제 고칠 때 (뚱이)

코드 버그는 현미경 들고 분석하면서 정작 내 생활 패턴과 인생 버그는 못 고침.

<p align="center">
  <img src="./images/05-dev-life/patrick-code-vs-life.png" width="480" alt="내 코드 고칠 때 vs 내 인생 문제 고칠 때 (뚱이)" />
</p>

<p align="center"><sub><code>#뚱이</code> <code>#현실</code> <code>#개발자일상</code> <code>#스폰지밥</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![내 코드 고칠 때 vs 내 인생 문제 고칠 때 (뚱이)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/patrick-code-vs-life.png)
```

</details>

---

<a id="meme-how-coffee-works"></a>
### 개발자의 생물학적 구조: 커피 → 마법 → 코드

오전 아이스 아메리카노가 공급되지 않으면 컴파일 자체가 중단되는 인체 메커니즘.

<p align="center">
  <img src="./images/05-dev-life/how-coffee-works.png" width="420" alt="개발자의 생물학적 구조: 커피 → 마법 → 코드" />
</p>

<p align="center"><sub><code>#커피</code> <code>#아아</code> <code>#카페인</code> <code>#개발자</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![개발자의 생물학적 구조: 커피 → 마법 → 코드](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/how-coffee-works.png)
```

</details>

---

<a id="meme-office-memes-vs-coding"></a>
### 개발밈 구경할 때 vs 실제 코딩할 때

지금 이 README 보면서 웃고 있지만 5분 뒤에 에러 로그 보면 다시 울어야 함.

<p align="center">
  <img src="./images/05-dev-life/office-memes-vs-coding.png" width="460" alt="개발밈 구경할 때 vs 실제 코딩할 때" />
</p>

<p align="center"><sub><code>#개발밈</code> <code>#더오피스</code> <code>#현타</code> <code>#공감</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![개발밈 구경할 때 vs 실제 코딩할 때](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/office-memes-vs-coding.png)
```

</details>

---

<a id="meme-friends-pain-humor"></a>
### 개발밈을 보고 있는 개발자의 속마음

"아, 내 고통을 기반으로 한 유머군. 하하하..." (웃고 있지만 눈물이 난다).

<p align="center">
  <img src="./images/05-dev-life/friends-pain-humor.png" width="460" alt="개발밈을 보고 있는 개발자의 속마음" />
</p>

<p align="center"><sub><code>#개발밈</code> <code>#프렌즈</code> <code>#고통</code> <code>#공감</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![개발밈을 보고 있는 개발자의 속마음](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/friends-pain-humor.png)
```

</details>

---

<a id="meme-pikachu-non-programmer"></a>
### 비개발자 친구한테 개발밈 보냈는데 안 웃길 때

나 혼자 5분간 웃다가 보냈는데 "...이게 왜 웃겨?"라는 답장이 왔을 때의 충격.

<p align="center">
  <img src="./images/05-dev-life/pikachu-non-programmer.png" width="440" alt="비개발자 친구한테 개발밈 보냈는데 안 웃길 때" />
</p>

<p align="center"><sub><code>#피카츄</code> <code>#비개발자</code> <code>#개발밈</code> <code>#공감</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![비개발자 친구한테 개발밈 보냈는데 안 웃길 때](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/pikachu-non-programmer.png)
```

</details>

---

<a id="meme-squidward-free-trial"></a>
### 15일 무료 체험 → '카드 정보를 입력하세요'

신나서 가입하려다가 결제 카드 입력창 보자마자 빛의 속도로 탭 닫기.

<p align="center">
  <img src="./images/05-dev-life/squidward-free-trial.png" width="460" alt="15일 무료 체험 → '카드 정보를 입력하세요'" />
</p>

<p align="center"><sub><code>#무료체험</code> <code>#구독</code> <code>#징징이</code> <code>#SaaS</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![15일 무료 체험 → '카드 정보를 입력하세요'](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/squidward-free-trial.png)
```

</details>

---

<a id="meme-xkcd-compiling"></a>
### 합법적으로 농땡이 피우는 1위 변명: "컴파일 중이에요!"

팀장님: "야 일 안 해?!" → 개발자: "컴파일 중이에요!" → 팀장님: "아, 계속 하세요."

<p align="center">
  <img src="./images/05-dev-life/xkcd-compiling.png" width="480" alt="합법적으로 농땡이 피우는 1위 변명: &quot;컴파일 중이에요!&quot;" />
</p>

<p align="center"><sub><code>#컴파일</code> <code>#빌드</code> <code>#농땡이</code> <code>#xkcd</code> · 출처: xkcd #303 (CC BY-NC 2.5)</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![합법적으로 농땡이 피우는 1위 변명: "컴파일 중이에요!"](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/xkcd-compiling.png)
```

</details>

---

<a id="meme-index-starts-at-0"></a>
### "넌 내 인생의 1번이야" (속마음: 난 0부터 세지만...)

배열 인덱스가 0부터 시작하는 프로그래머의 은밀한 고백.

<p align="center">
  <img src="./images/05-dev-life/index-starts-at-0.png" width="480" alt="&quot;넌 내 인생의 1번이야&quot; (속마음: 난 0부터 세지만...)" />
</p>

<p align="center"><sub><code>#인덱스0</code> <code>#연애</code> <code>#배열</code> <code>#개발자유머</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
!["넌 내 인생의 1번이야" (속마음: 난 0부터 세지만...)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/index-starts-at-0.png)
```

</details>

---

<a id="meme-three-beers-binary"></a>
### 프로그래머 3명이 술집에 들어가서 맥주 3잔을 시킬 때

손가락 두 개를 펼치며 "맥주 3잔 주세요" (0, 1, 2니까 맞음).

<p align="center">
  <img src="./images/05-dev-life/three-beers-binary.png" width="460" alt="프로그래머 3명이 술집에 들어가서 맥주 3잔을 시킬 때" />
</p>

<p align="center"><sub><code>#인덱스0</code> <code>#맥주</code> <code>#개발자개그</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![프로그래머 3명이 술집에 들어가서 맥주 3잔을 시킬 때](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/three-beers-binary.png)
```

</details>

---

<a id="meme-java-vs-javascript"></a>
### Java 개발자에게 JavaScript 포지션 제안하는 리크루터

Java와 JavaScript의 관계는 햄(Ham)과 햄스터(Hamster)의 관계와 같다.

<p align="center">
  <img src="./images/05-dev-life/java-vs-javascript.png" width="480" alt="Java 개발자에게 JavaScript 포지션 제안하는 리크루터" />
</p>

<p align="center"><sub><code>#Java</code> <code>#JavaScript</code> <code>#리크루터</code> <code>#채용</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![Java 개발자에게 JavaScript 포지션 제안하는 리크루터](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/java-vs-javascript.png)
```

</details>

---

<a id="meme-cpp-in-java"></a>
### "나 Java에서 C++ 써" (캡틴 아메리카 엘리베이터)

`System.out.println(c++);` — 개발자 아재 개그 최강자.

<p align="center">
  <img src="./images/05-dev-life/cpp-in-java.jpg" width="460" alt="&quot;나 Java에서 C++ 써&quot; (캡틴 아메리카 엘리베이터)" />
</p>

<p align="center"><sub><code>#Java</code> <code>#C++</code> <code>#아재개그</code> <code>#마블</code> · 출처: codewithpom/dev-meme</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
!["나 Java에서 C++ 써" (캡틴 아메리카 엘리베이터)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/cpp-in-java.jpg)
```

</details>

---

<a id="meme-alias-please-sudo"></a>
### 예의 바른 개발자의 리눅스 꿀팁: alias please="sudo"

`$ please shutdown` — 터미널과 다정하게 대화하는 법.

<p align="center">
  <img src="./images/05-dev-life/alias-please-sudo.png" width="520" alt="예의 바른 개발자의 리눅스 꿀팁: alias please=&quot;sudo&quot;" />
</p>

<p align="center"><sub><code>#Linux</code> <code>#sudo</code> <code>#터미널</code> <code>#꿀팁</code> · 출처: r/ProgrammerHumor</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![예의 바른 개발자의 리눅스 꿀팁: alias please="sudo"](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/alias-please-sudo.png)
```

</details>

---

<a id="meme-coding-is-practice"></a>
### "코딩 어쩜 그렇게 잘해? 타고난 재능인가 봐..."

"연습이야." → "신비롭네, 타고난 천재..." → "연습이라고."

<p align="center">
  <img src="./images/05-dev-life/coding-is-practice.png" width="420" alt="&quot;코딩 어쩜 그렇게 잘해? 타고난 재능인가 봐...&quot;" />
</p>

<p align="center"><sub><code>#성장</code> <code>#연습</code> <code>#공감</code> <code>#만화</code> · 출처: Sarah Andersen 패러디</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
!["코딩 어쩜 그렇게 잘해? 타고난 재능인가 봐..."](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/coding-is-practice.png)
```

</details>

---

<a id="meme-vr-meeting-lag"></a>
### 최첨단 화상회의의 현실

"제 목소리 들리시나요? 마이크 바꿔보실래요? 지금 말하고 계신가요?"

<p align="center">
  <img src="./images/05-dev-life/vr-meeting-lag.png" width="480" alt="최첨단 화상회의의 현실" />
</p>

<p align="center"><sub><code>#재택근무</code> <code>#화상회의</code> <code>#회의</code> <code>#CommitStrip</code> · 출처: CommitStrip</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![최첨단 화상회의의 현실](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/vr-meeting-lag.png)
```

</details>

---

<a id="meme-pm-watching-monitor"></a>
### PM이 갑자기 내 모니터를 쳐다볼 때 (GIF)

0.1초 만에 Alt+Tab으로 코드 창 띄우는 개발자 반사신경.

<p align="center">
  <img src="./images/05-dev-life/pm-watching-monitor.gif" width="440" alt="PM이 갑자기 내 모니터를 쳐다볼 때 (GIF)" />
</p>

<p align="center"><sub><code>#PM</code> <code>#월급루팡</code> <code>#AltTab</code> <code>#움짤</code> · 출처: Luavis/life-of-programmer</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![PM이 갑자기 내 모니터를 쳐다볼 때 (GIF)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/pm-watching-monitor.gif)
```

</details>

---

<a id="meme-demo-no-one-noticed"></a>
### 발표 도중 아무도 버그를 눈치채지 못했을 때 (GIF)

시연 중 에러가 났지만 자연스럽게 다음 슬라이드로 넘어갔을 때의 안도감.

<p align="center">
  <img src="./images/05-dev-life/demo-no-one-noticed.gif" width="440" alt="발표 도중 아무도 버그를 눈치채지 못했을 때 (GIF)" />
</p>

<p align="center"><sub><code>#시연</code> <code>#발표</code> <code>#버그</code> <code>#움짤</code> · 출처: Luavis/life-of-programmer</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![발표 도중 아무도 버그를 눈치채지 못했을 때 (GIF)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/demo-no-one-noticed.gif)
```

</details>

---

<a id="meme-weekend-escape"></a>
### 다들 버그 고치고 있는데 내 일 끝나서 주말에 놀러 갈 때 (GIF)

슬랙 알림 끄고 유유히 퇴근하는 승리자의 발걸음.

<p align="center">
  <img src="./images/05-dev-life/weekend-escape.gif" width="440" alt="다들 버그 고치고 있는데 내 일 끝나서 주말에 놀러 갈 때 (GIF)" />
</p>

<p align="center"><sub><code>#칼퇴</code> <code>#주말</code> <code>#퇴근</code> <code>#움짤</code> · 출처: Luavis/life-of-programmer</sub></p>

<details>
<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>

```markdown
![다들 버그 고치고 있는데 내 일 끝나서 주말에 놀러 갈 때 (GIF)](https://raw.githubusercontent.com/yunsell/k-dev-memes/main/images/05-dev-life/weekend-escape.gif)
```

</details>

---

<p align="right"><a href="#toc">⬆️ 목차로 돌아가기</a></p>

## 🤝 새로운 개발밈 제보 / 기여 방법

재밌는 개발 짤방을 알고 계신가요? 누구나 1분 만에 이 모음집에 추가할 수 있습니다!

### 방법 1. Issue로 초간단 제보 (코드 작성 불필요)
1. 상단 **Issues** 탭 → **New Issue** → **[🎭 새로운 개발밈 제보하기](https://github.com/yunsell/k-dev-memes/issues/new?template=submit-meme.yml)** 클릭
2. 짤방 이미지를 드래그 앤 드롭하고 제목·한 줄 설명만 적어 올리면 끝!

### 방법 2. Pull Request로 직접 추가
1. `images/<카테고리>/` 폴더에 이미지(`.jpg`, `.png`, `.gif`, `.webp`)를 넣습니다.
2. `memes.json`에 항목 1개를 추가합니다.
3. 아래 명령어를 실행하면 `README.md`가 자동으로 업데이트됩니다 (안 돌려도 머지 시 GitHub Actions가 자동 갱신해 줍니다!).

```bash
node scripts/generate-readme.mjs
```

## ⚖️ 출처 및 삭제 요청 안내

- 본 저장소는 개발자 커뮤니티에서 널리 공유되는 유머 짤방과 공개 라이선스 만화(xkcd 등, CC BY-NC 2.5)를 비영리 교육·커뮤니티 공감 목적으로 아카이빙합니다.
- 모든 짤방의 저작권은 원작자에게 있으며, 원작자의 요청이나 저작권 문제가 있는 이미지는 **Issue**를 남겨주시면 즉시 삭제 또는 출처 수정 처리하겠습니다.

<!-- Auto-generated by scripts/generate-readme.mjs from memes.json -->
