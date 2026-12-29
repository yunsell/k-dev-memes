import type { Meme } from '../types';

/** 현재 배포된 GitHub Pages / 로컬 호스트 기준 절대 자산 URL을 생성한다. */
export function getAbsoluteAssetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\.?\//, '');
  if (/^https?:\/\//i.test(clean)) return clean;
  try {
    return new URL(clean, window.location.href).href;
  } catch {
    return `./${clean}`;
  }
}

/** GitHub PR / Issue 코멘트에 바로 붙여넣을 Markdown 스니펫 생성 */
export function buildMarkdownSnippet(meme: Meme): string {
  if (meme.type === 'code') {
    const lang = meme.language ?? 'text';
    return `### ${meme.title}\n\n\`\`\`${lang}\n${meme.code ?? ''}\n\`\`\`\n> ${meme.caption}`;
  }
  const url = getAbsoluteAssetUrl(meme.imagePath ?? '');
  return `![${meme.title}](${url})\n> ${meme.caption}`;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

/**
 * 이미지(SVG 포함)를 고해상도 PNG Blob으로 렌더링한다.
 * customTop / customBottom 텍스트를 넘기면 밈 상단/하단에 커스텀 캡션을 얹는다.
 */
export async function renderMemeToPngBlob(
  imagePath: string,
  customTop?: string,
  customBottom?: string,
): Promise<Blob> {
  const url = getAbsoluteAssetUrl(imagePath);
  const img = new Image();
  img.crossOrigin = 'anonymous';

  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('이미지를 불러오지 못했습니다.'));
    img.src = url;
  });

  const width = img.naturalWidth || 800;
  const height = img.naturalHeight || 500;
  const scale = 2; // 고해상도 Retina 출력

  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 컨텍스트를 생성할 수 없습니다.');

  ctx.scale(scale, scale);
  ctx.drawImage(img, 0, 0, width, height);

  const drawMemeBanner = (text: string, y: number) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    ctx.save();
    ctx.fillStyle = 'rgba(9, 9, 11, 0.82)';
    ctx.fillRect(0, y - 36, width, 54);
    ctx.font = '900 26px Pretendard, "Malgun Gothic", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#09090b';
    ctx.strokeText(trimmed, width / 2, y - 9);
    ctx.fillStyle = '#fef08a';
    ctx.fillText(trimmed, width / 2, y - 9);
    ctx.restore();
  };

  if (customTop) drawMemeBanner(customTop, 42);
  if (customBottom) drawMemeBanner(customBottom, height - 18);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('PNG 변환에 실패했습니다.'));
    }, 'image/png');
  });
}

/** 슬랙/카카오톡/디스코드에 바로 Ctrl+V 가능한 이미지 클립보드 복사 */
export async function copyMemeImageToClipboard(
  imagePath: string,
  customTop?: string,
  customBottom?: string,
): Promise<{ ok: boolean; fallbackText?: boolean }> {
  try {
    const blob = await renderMemeToPngBlob(imagePath, customTop, customBottom);
    if (navigator.clipboard && 'write' in navigator.clipboard && typeof ClipboardItem !== 'undefined') {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      return { ok: true };
    }
  } catch {
    // 브라우저가 이미지 클립보드 쓰기를 막는 경우 URL 복사로 graceful fallback
  }

  const url = getAbsoluteAssetUrl(imagePath);
  const copied = await copyTextToClipboard(url);
  return { ok: copied, fallbackText: true };
}

/** PNG 파일로 다운로드 (커스텀 문구 포함 가능) */
export async function downloadMemeAsPng(
  imagePath: string,
  filename: string,
  customTop?: string,
  customBottom?: string,
): Promise<void> {
  const blob = await renderMemeToPngBlob(imagePath, customTop, customBottom);
  const objectUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = objectUrl;
  a.download = filename.replace(/\.[^.]+$/, '') + '.png';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(objectUrl);
}
