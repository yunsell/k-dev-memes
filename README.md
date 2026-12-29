# 🎭 MemeCode (`k-dev-memes`)

> **회사 모니터에 띄워놔도 완벽하게 일하는 것처럼 보이는 한국 개발자 밈 IDE**  
> 100% 정적 사이트(GitHub Pages)로 동작하며, PR 코멘트와 슬랙/카톡에 짤방을 원클릭으로 붙여넣을 수 있습니다.

## ✨ 주요 기능
- **VS Code 위장 UI**: Explorer 파일 트리, 탭 바, Breadcrumb, 5종 IDE 컬러 테마(`Dark+`, `One Dark Pro`, `Dracula`, `Monokai`, `Light+ 눈뽕주의`)
- **🕵️ 일하는 척 모드 (Boss Mode — `Shift + Esc`)**: 뒤에 팀장님이 지나갈 때 단축키 한 방으로 실무 TypeScript 정산 코드(`PaymentSettlementService.ts`) + 테스트 통과 터미널로 0.1초 만에 위장!
- **⚡ 한글 초성 검색 Command Palette (`Ctrl + K` / `/`)**: `ㄱㅇㅇ`(금요일), `ㅍㄱ`(판교), `ㄹㄱㅅ`(레거시), `ㄴㄹㅋ`(내 로컬) 초성만으로 초고속 검색
- **📋 실무 원클릭 복사 4종**:
  - GitHub PR 코멘트용 Markdown 스니펫 복사 + **실시간 PR 코멘트 미리보기**
  - 슬랙/카카오톡/디스코드 바로 붙여넣기용 **고해상도 PNG 이미지 클립보드 복사**
  - **짤방 상·하단 자막 커스텀 편집기** (원하는 문구 얹어서 바로 PNG 복사/저장)
- **💻 하단 인터랙티브 K-개발자 터미널**: `meme`, `deploy --friday`, `fortune`, `pangyo`, `git blame`, `boss` 명령어 지원
- **🏆 기여자 명예의 전당 (`contributors.json`)**: PR 머지 시 자동 집계 및 개발자 등급 뱃지 부여

## 🚀 로컬 실행 방법
```bash
npm install
npm run dev
```

## 📦 GitHub Pages 배포 방법
1. 이 폴더(`k-dev-memes`)를 새 GitHub 저장소에 `main` 브랜치로 푸시합니다.
2. GitHub 저장소 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 선택합니다.
3. `.github/workflows/deploy.yml`이 자동으로 `memes.json` 검증 → 빌드 → GitHub Pages 배포를 완료합니다!

## 🤝 개발밈 추가(기여) 방법
1. `public/memes/`에 이미지(`.webp`, `.png`, `.gif`, `.svg`)를 추가합니다.
2. `src/data/memes.json`에 항목을 추가합니다.
3. 아래 명령어로 스키마와 파일 경로를 검증한 뒤 PR을 올려주세요!
```bash
npm run validate:memes
```
PR이 번거로우시다면 **Issues → 🎭 새로운 개발밈 제보하기** 템플릿으로 짤만 올려주셔도 됩니다!
