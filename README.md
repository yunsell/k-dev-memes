<div align="center">

# 💻 k-dev-memes — 개발자 밈 · 짤방 아카이브

**PR 리뷰, 슬랙, 발표 자료, 야근 중 현타 올 때 바로 꺼내 쓰는 개발자 밈 모음집**

![Total Memes](https://img.shields.io/badge/총_짤방-36개-007acc?style=for-the-badge) ![Static](https://img.shields.io/badge/만화·이미지-28개-10b981?style=for-the-badge) ![GIF](https://img.shields.io/badge/상황별_움짤-8개-f59e0b?style=for-the-badge) ![PRs Welcome](https://img.shields.io/badge/PR_제보-환영-2ea44f?style=for-the-badge)

> ⭐ 마음에 드는 짤을 발견하셨다면 우측 상단 **Star**를 눌러 즐겨찾기해 두세요!
>
> 🎭 각 짤방 아래의 **`PR 코멘트 / 블로그용 Markdown 복사`**를 펼치면 GitHub 복사 버튼으로 바로 붙여넣을 수 있습니다.

</div>

---

<a id="toc"></a>
## 📚 상황별 목차

| 카테고리 | 설명 | 짤방 수 |
| :--- | :--- | :---: |
| [🚀 기획 · 개발 · 마감의 현실](#01-dev-lifecycle) | 원래 계획한 디자인부터 베타 테스트, 마감 직전 사양 변경까지 | **4개** |
| [🐛 코딩 · 디버깅 · 리팩토링](#02-coding-debugging) | 건드리면 망하는 코드, 추리 게임 디버깅, 새벽 3시 세미콜론 | **8개** |
| [🎨 프론트엔드 · 백엔드 · UX 대참사](#03-frontend-ux) | 개발자의 '직관적인 UI' vs 유저의 상상을 초월하는 사용법 | **5개** |
| [🔥 배포 · Git · 인프라 · 보안](#04-deploy-git-infra) | 오픈소스 젠가, 프로덕션 배포 기도, SQL 인젝션, 월요일 먹통 | **7개** |
| [☕ 개발자 일상 · 복붙 · 커리어](#05-dev-life) | 스택오버플로우, 컴파일 농땡이, 0부터 세기, 회의·발표 생존기 | **12개** |

- 👉 [🤝 새로운 개발밈 제보 / PR 기여 방법](#-새로운-개발밈-제보--기여-방법)
- 👉 [⚖️ 출처 및 삭제 요청 안내](#️-출처-및-삭제-요청-안내)

---

<a id="01-dev-lifecycle"></a>
## 🚀 기획 · 개발 · 마감의 현실 (4)

> 원래 계획한 디자인부터 베타 테스트, 마감 직전 사양 변경까지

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

<p align="right"><a href="#toc">⬆️ 목차로 돌아가기</a></p>

<a id="02-coding-debugging"></a>
## 🐛 코딩 · 디버깅 · 리팩토링 (8)

> 건드리면 망하는 코드, 추리 게임 디버깅, 새벽 3시 세미콜론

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

<p align="right"><a href="#toc">⬆️ 목차로 돌아가기</a></p>

<a id="03-frontend-ux"></a>
## 🎨 프론트엔드 · 백엔드 · UX 대참사 (5)

> 개발자의 '직관적인 UI' vs 유저의 상상을 초월하는 사용법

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

<p align="right"><a href="#toc">⬆️ 목차로 돌아가기</a></p>

<a id="04-deploy-git-infra"></a>
## 🔥 배포 · Git · 인프라 · 보안 (7)

> 오픈소스 젠가, 프로덕션 배포 기도, SQL 인젝션, 월요일 먹통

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

<p align="right"><a href="#toc">⬆️ 목차로 돌아가기</a></p>

<a id="05-dev-life"></a>
## ☕ 개발자 일상 · 복붙 · 커리어 (12)

> 스택오버플로우, 컴파일 농땡이, 0부터 세기, 회의·발표 생존기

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
