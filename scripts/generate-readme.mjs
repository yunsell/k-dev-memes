import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dataPath = path.join(root, 'memes.json');
const readmePath = path.join(root, 'README.md');
const isCheckMode = process.argv.includes('--check');

const config = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
const { repo, branch, categories, memes } = config;

// 1. 스키마 및 이미지 존재 여부 검증
const errors = [];
const catIds = new Set(categories.map((c) => c.id));
const seenIds = new Set();

memes.forEach((m, idx) => {
  const tag = `[#${idx + 1} ${m.id ?? 'unknown'}]`;
  if (!m.id) errors.push(`${tag} missing "id"`);
  if (seenIds.has(m.id)) errors.push(`${tag} duplicate id "${m.id}"`);
  seenIds.add(m.id);

  if (!catIds.has(m.category)) errors.push(`${tag} invalid category "${m.category}"`);
  if (!m.title || !m.caption || !m.path) errors.push(`${tag} missing title/caption/path`);

  const imgFullPath = path.join(root, m.path);
  if (!fs.existsSync(imgFullPath)) {
    errors.push(`${tag} image file not found: ${m.path}`);
  }
});

if (errors.length > 0) {
  console.error('❌ memes.json 검증 실패:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

// GitHub Heading Anchor 생성 규칙
function toAnchor(cat) {
  return `${cat.emoji}-${cat.title}`
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

const rawBase = `https://raw.githubusercontent.com/${repo}/${branch}`;
const gifCount = memes.filter((m) => m.path.toLowerCase().endsWith('.gif')).length;
const staticCount = memes.length - gifCount;

const lines = [];

// Header
lines.push(`<div align="center">`);
lines.push(``);
lines.push(`# 💻 k-dev-memes — 개발자 밈 · 짤방 아카이브`);
lines.push(``);
lines.push(`**PR 리뷰, 슬랙, 발표 자료, 야근 중 현타 올 때 바로 꺼내 쓰는 개발자 밈 모음집**`);
lines.push(``);
lines.push(
  `![Total Memes](https://img.shields.io/badge/총_짤방-${memes.length}개-007acc?style=for-the-badge) ` +
    `![Static](https://img.shields.io/badge/만화·이미지-${staticCount}개-10b981?style=for-the-badge) ` +
    `![GIF](https://img.shields.io/badge/상황별_움짤-${gifCount}개-f59e0b?style=for-the-badge) ` +
    `![PRs Welcome](https://img.shields.io/badge/PR_제보-환영-2ea44f?style=for-the-badge)`
);
lines.push(``);
lines.push(`> ⭐ 마음에 드는 짤을 발견하셨다면 우측 상단 **Star**를 눌러 즐겨찾기해 두세요!`);
lines.push(`>`);
lines.push(`> 🎭 각 짤방 아래의 **\`PR 코멘트 / 블로그용 Markdown 복사\`**를 펼치면 GitHub 복사 버튼으로 바로 붙여넣을 수 있습니다.`);
lines.push(``);
lines.push(`</div>`);
lines.push(``);
lines.push(`---`);
lines.push(``);

// Table of Contents
lines.push(`<a id="toc"></a>`);
lines.push(`## 📚 상황별 목차`);
lines.push(``);
lines.push(`| 카테고리 | 설명 | 짤방 수 |`);
lines.push(`| :--- | :--- | :---: |`);

for (const cat of categories) {
  const count = memes.filter((m) => m.category === cat.id).length;
  lines.push(`| [${cat.emoji} ${cat.title}](#${cat.id}) | ${cat.description} | **${count}개** |`);
}

lines.push(``);
lines.push(`<details>`);
lines.push(`<summary>🔎 전체 ${memes.length}개 짤방 제목 한눈에 보기 (빠른 점프)</summary>`);
lines.push(``);
for (const cat of categories) {
  const items = memes.filter((m) => m.category === cat.id);
  lines.push(`**${cat.emoji} ${cat.title}**`);
  for (const m of items) {
    lines.push(`- [${m.title}](#meme-${m.id})`);
  }
  lines.push(``);
}
lines.push(`</details>`);
lines.push(``);
lines.push(`- 👉 [🤝 새로운 개발밈 제보 / PR 기여 방법](#-새로운-개발밈-제보--기여-방법)`);
lines.push(`- 👉 [⚖️ 출처 및 삭제 요청 안내](#️-출처-및-삭제-요청-안내)`);
lines.push(``);
lines.push(`---`);
lines.push(``);

// Category Sections
for (const cat of categories) {
  const items = memes.filter((m) => m.category === cat.id);
  lines.push(`<a id="${cat.id}"></a>`);
  lines.push(`## ${cat.emoji} ${cat.title} (${items.length})`);
  lines.push(``);
  lines.push(`> ${cat.description}`);
  lines.push(``);

  for (const m of items) {
    const rawUrl = `${rawBase}/${m.path}`;
    const width = m.width ?? 500;
    const tagBadges = (m.tags ?? []).map((t) => `<code>#${t}</code>`).join(' ');

    lines.push(`<a id="meme-${m.id}"></a>`);
    lines.push(`### ${m.title}`);
    lines.push(``);
    lines.push(`${m.caption}`);
    lines.push(``);
    lines.push(`<p align="center">`);
    lines.push(`  <img src="./${m.path}" width="${width}" alt="${m.title.replace(/"/g, '&quot;')}" />`);
    lines.push(`</p>`);
    lines.push(``);
    lines.push(`<p align="center"><sub>${tagBadges}${m.source ? ` · 출처: ${m.source}` : ''}</sub></p>`);
    lines.push(``);
    lines.push(`<details>`);
    lines.push(`<summary>📋 PR 코멘트 / 블로그용 Markdown 복사</summary>`);
    lines.push(``);
    lines.push('```markdown');
    lines.push(`![${m.title}](${rawUrl})`);
    lines.push('```');
    lines.push(``);
    lines.push(`</details>`);
    lines.push(``);
    lines.push(`---`);
    lines.push(``);
  }

  lines.push(`<p align="right"><a href="#toc">⬆️ 목차로 돌아가기</a></p>`);
  lines.push(``);
}

// Contributing Section
lines.push(`## 🤝 새로운 개발밈 제보 / 기여 방법`);
lines.push(``);
lines.push(`재밌는 개발 짤방을 알고 계신가요? 누구나 1분 만에 이 모음집에 추가할 수 있습니다!`);
lines.push(``);
lines.push(`### 방법 1. Issue로 초간단 제보 (코드 작성 불필요)`);
lines.push(`1. 상단 **Issues** 탭 → **New Issue** → **[🎭 새로운 개발밈 제보하기](https://github.com/${repo}/issues/new?template=submit-meme.yml)** 클릭`);
lines.push(`2. 짤방 이미지를 드래그 앤 드롭하고 제목·한 줄 설명만 적어 올리면 끝!`);
lines.push(``);
lines.push(`### 방법 2. Pull Request로 직접 추가`);
lines.push(`1. \`images/<카테고리>/\` 폴더에 이미지(\`.jpg\`, \`.png\`, \`.gif\`, \`.webp\`)를 넣습니다.`);
lines.push(`2. \`memes.json\`에 항목 1개를 추가합니다.`);
lines.push(`3. 아래 명령어를 실행하면 \`README.md\`가 자동으로 업데이트됩니다 (안 돌려도 머지 시 GitHub Actions가 자동 갱신해 줍니다!).`);
lines.push(``);
lines.push('```bash');
lines.push(`node scripts/generate-readme.mjs`);
lines.push('```');
lines.push(``);

// License / Takedown notice
lines.push(`## ⚖️ 출처 및 삭제 요청 안내`);
lines.push(``);
lines.push(`- 본 저장소는 개발자 커뮤니티에서 널리 공유되는 유머 짤방과 공개 라이선스 만화(xkcd 등, CC BY-NC 2.5)를 비영리 교육·커뮤니티 공감 목적으로 아카이빙합니다.`);
lines.push(`- 모든 짤방의 저작권은 원작자에게 있으며, 원작자의 요청이나 저작권 문제가 있는 이미지는 **Issue**를 남겨주시면 즉시 삭제 또는 출처 수정 처리하겠습니다.`);
lines.push(``);
lines.push(`<!-- Auto-generated by scripts/generate-readme.mjs from memes.json -->`);
lines.push(``);

const generated = lines.join('\n');

if (isCheckMode) {
  const current = fs.existsSync(readmePath) ? fs.readFileSync(readmePath, 'utf-8') : '';
  if (current.replace(/\r\n/g, '\n') !== generated.replace(/\r\n/g, '\n')) {
    console.error('❌ README.md가 memes.json과 동기화되어 있지 않습니다. `node scripts/generate-readme.mjs`를 실행해 주세요.');
    process.exit(1);
  }
  console.log(`✅ 검증 통과! 총 ${memes.length}개 밈과 README.md가 정상 동기화되어 있습니다.`);
  process.exit(0);
}

fs.writeFileSync(readmePath, generated, 'utf-8');
console.log(`✅ README.md 생성 완료! (카테고리 ${categories.length}개, 총 밈 ${memes.length}개)`);
