import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dataPath = path.join(root, 'src', 'data', 'memes.json');
const publicDir = path.join(root, 'public');

const VALID_CATEGORIES = new Set([
  'pr-review',
  'deploy-ops',
  'legacy-bug',
  'communication',
  'work-life',
  'ai-vibe',
  'code-comments',
]);

const raw = fs.readFileSync(dataPath, 'utf-8');
const memes = JSON.parse(raw);

if (!Array.isArray(memes)) {
  console.error('❌ memes.json must be an array.');
  process.exit(1);
}

const ids = new Set();
const errors = [];

memes.forEach((m, idx) => {
  const prefix = `[#${idx} ${m?.id ?? 'unknown'}]`;

  if (!m.id || typeof m.id !== 'string') errors.push(`${prefix} missing string "id"`);
  if (ids.has(m.id)) errors.push(`${prefix} duplicate id "${m.id}"`);
  ids.add(m.id);

  for (const field of ['title', 'filename', 'caption', 'usage', 'contributor', 'createdAt']) {
    if (!m[field] || typeof m[field] !== 'string') {
      errors.push(`${prefix} missing string "${field}"`);
    }
  }

  if (!VALID_CATEGORIES.has(m.category)) {
    errors.push(`${prefix} invalid category "${m.category}"`);
  }

  if (!Array.isArray(m.tags) || m.tags.length === 0) {
    errors.push(`${prefix} "tags" must be a non-empty array`);
  }

  if (m.type === 'image') {
    if (!m.imagePath) {
      errors.push(`${prefix} image meme requires "imagePath"`);
    } else if (!/^https?:\/\//i.test(m.imagePath)) {
      const fullImgPath = path.join(publicDir, m.imagePath);
      if (!fs.existsSync(fullImgPath)) {
        errors.push(`${prefix} image file not found: public/${m.imagePath}`);
      }
    }
  } else if (m.type === 'code') {
    if (!m.code || typeof m.code !== 'string') {
      errors.push(`${prefix} code meme requires "code" string`);
    }
  } else {
    errors.push(`${prefix} invalid type "${m.type}" (must be "image" or "code")`);
  }
});

if (errors.length > 0) {
  console.error('❌ memes.json 검증 실패:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`✅ memes.json 검증 통과! 총 ${memes.length}개 밈이 정상입니다.`);
