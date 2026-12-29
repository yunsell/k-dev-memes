import React from 'react';

interface CodeBlockProps {
  code: string;
  language?: string;
  compact?: boolean;
  maxLines?: number;
}

interface Token {
  text: string;
  className?: string;
}

const KEYWORDS = new Set([
  'import', 'from', 'export', 'default', 'interface', 'type', 'class', 'extends',
  'implements', 'constructor', 'private', 'public', 'readonly', 'async', 'await',
  'function', 'const', 'let', 'var', 'return', 'if', 'else', 'for', 'of', 'in',
  'continue', 'try', 'catch', 'throw', 'new', 'def', 'SELECT', 'FROM', 'WHERE',
  'AND', 'OR', 'ORDER', 'BY', 'ASC', 'LIMIT', 'UPDATE', 'SET', 'INSERT', 'INTO',
  'VALUES', 'ON', 'CONFLICT', 'DO', 'NOTHING', 'DELETE', 'AS', 'DATE', 'AT', 'TIME', 'ZONE',
  'Boolean', 'null', 'undefined', 'true', 'false',
]);

function tokenizeLine(line: string, language?: string): Token[] {
  const trimmed = line.trimStart();

  // 전체 줄 주석
  if (
    trimmed.startsWith('//') ||
    trimmed.startsWith('--') ||
    trimmed.startsWith('/*') ||
    trimmed.startsWith('*') ||
    trimmed.startsWith('*/') ||
    (trimmed.startsWith('#') && language !== 'markdown')
  ) {
    return [{ text: line, className: 'tok-comment' }];
  }

  // Markdown 헤더
  if (language === 'markdown' && trimmed.startsWith('#')) {
    return [{ text: line, className: 'tok-keyword' }];
  }

  // YAML key: value
  if (language === 'yaml') {
    const yamlMatch = line.match(/^(\s*-?\s*)([a-zA-Z0-9_-]+)(:)(.*)$/);
    if (yamlMatch) {
      return [
        { text: yamlMatch[1] },
        { text: yamlMatch[2], className: 'tok-key' },
        { text: yamlMatch[3] },
        { text: yamlMatch[4], className: yamlMatch[4].includes('"') ? 'tok-string' : 'tok-number' },
      ];
    }
  }

  // 인라인 주석 분리
  let codePart = line;
  let commentPart = '';
  const inlineCommentIdx =
    line.indexOf(' //') >= 0
      ? line.indexOf(' //')
      : line.indexOf(' --') >= 0
        ? line.indexOf(' --')
        : language === 'python' && line.indexOf(' #') >= 0
          ? line.indexOf(' #')
          : -1;

  if (inlineCommentIdx >= 0) {
    codePart = line.slice(0, inlineCommentIdx);
    commentPart = line.slice(inlineCommentIdx);
  }

  const tokens: Token[] = [];
  const regex = /("(?:\\.|[^"])*"|'(?:\\.|[^'])*'|`(?:\\.|[^`])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(codePart)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: codePart.slice(lastIndex, match.index) });
    }
    const word = match[0];
    if (word.startsWith('"') || word.startsWith("'") || word.startsWith('`')) {
      tokens.push({ text: word, className: 'tok-string' });
    } else if (/^\d/.test(word)) {
      tokens.push({ text: word, className: 'tok-number' });
    } else if (KEYWORDS.has(word)) {
      tokens.push({ text: word, className: 'tok-keyword' });
    } else if (/^[A-Z][A-Za-z0-9_]*$/.test(word)) {
      tokens.push({ text: word, className: 'tok-type' });
    } else if (codePart[match.index + word.length] === '(') {
      tokens.push({ text: word, className: 'tok-func' });
    } else {
      tokens.push({ text: word });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < codePart.length) {
    tokens.push({ text: codePart.slice(lastIndex) });
  }
  if (commentPart) {
    tokens.push({ text: commentPart, className: 'tok-comment' });
  }

  return tokens;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = 'typescript',
  compact = false,
  maxLines,
}) => {
  const allLines = code.split('\n');
  const lines = maxLines ? allLines.slice(0, maxLines) : allLines;
  const truncated = maxLines ? allLines.length > maxLines : false;

  return (
    <div
      className={`font-mono-code overflow-x-auto select-text ${
        compact ? 'text-[11.5px] leading-[1.55]' : 'text-[13px] leading-[1.68]'
      }`}
    >
      <table className="w-full border-collapse">
        <tbody>
          {lines.map((line, i) => (
            <tr key={i} className="hover:bg-[var(--vsc-hover)]/50">
              <td
                className="select-none text-right pr-4 pl-3 align-top text-[var(--vsc-muted)]/70"
                style={{ width: compact ? '2.2rem' : '3rem' }}
              >
                {i + 1}
              </td>
              <td className="pr-4 whitespace-pre">
                {line === '' ? (
                  <span>&nbsp;</span>
                ) : (
                  tokenizeLine(line, language).map((tok, idx) => (
                    <span key={idx} className={tok.className}>
                      {tok.text}
                    </span>
                  ))
                )}
              </td>
            </tr>
          ))}
          {truncated && (
            <tr>
              <td className="select-none text-right pr-4 pl-3 text-[var(--vsc-muted)]">…</td>
              <td className="pr-4 text-[var(--vsc-muted)] italic">
                // +{allLines.length - lines.length}줄 더 보기 (클릭해서 에디터 탭으로 열기)
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
