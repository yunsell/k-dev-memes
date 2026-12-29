export type MemeType = 'image' | 'code';

export type CategoryId =
  | 'all'
  | 'pr-review'
  | 'deploy-ops'
  | 'legacy-bug'
  | 'communication'
  | 'work-life'
  | 'ai-vibe'
  | 'code-comments';

export interface Meme {
  id: string;
  title: string;
  filename: string;
  type: MemeType;
  category: Exclude<CategoryId, 'all'>;
  tags: string[];
  caption: string;
  usage: string;
  contributor: string;
  source: string;
  createdAt: string;
  likes: number;
  /** type === 'image' 일 때 public/memes/ 기준 파일명 또는 URL */
  imagePath?: string;
  /** type === 'code' 일 때 코드 본문과 언어 */
  code?: string;
  language?: string;
}

export interface CategoryMeta {
  id: CategoryId;
  folderName: string;
  label: string;
  shortDesc: string;
  accentColor: string;
}

export type ThemeId = 'dark-plus' | 'one-dark' | 'dracula' | 'monokai' | 'light-plus';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  badge?: string;
}

export type EditorTab =
  | { id: string; kind: 'category'; categoryId: CategoryId; title: string }
  | { id: string; kind: 'meme'; memeId: string; title: string }
  | { id: string; kind: 'readme'; title: string }
  | { id: string; kind: 'contributors'; title: string }
  | { id: string; kind: 'fortune'; title: string };

export interface OutputLog {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'SUCCESS';
  message: string;
}
