import type { CategoryMeta, ThemeOption } from '../types';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'all',
    folderName: 'ALL_MEMES',
    label: '전체 밈 아카이브',
    shortDesc: '모든 한국 개발자 밈을 한눈에 탐색',
    accentColor: '#3794ff',
  },
  {
    id: 'pr-review',
    folderName: '01-pr-review',
    label: 'PR 리뷰 & LGTM',
    shortDesc: '3초 승인, nit 코멘트 폭탄, 리뷰 요청 짤',
    accentColor: '#3fb950',
  },
  {
    id: 'deploy-ops',
    folderName: '02-deploy-ops',
    label: '금요일 배포 & 장애',
    shortDesc: '배포 전 기도, 롤백, 서버 불남, WHERE 없는 DELETE',
    accentColor: '#f85149',
  },
  {
    id: 'legacy-bug',
    folderName: '03-legacy-bug',
    label: '레거시 & 버그',
    shortDesc: '내 로컬에선 되는데, git blame, CSS 중앙정렬',
    accentColor: '#d29922',
  },
  {
    id: 'communication',
    folderName: '04-communication',
    label: '기획변경 & 판교사투리',
    shortDesc: '버튼 하나만 추가해 주세요, 얼라인/팔로업 번역',
    accentColor: '#a371f7',
  },
  {
    id: 'work-life',
    folderName: '05-work-life',
    label: '칼퇴 & 야근 & 월급',
    shortDesc: '17:59 슬랙 허들, 월급 302 리다이렉트, 생존 10계명',
    accentColor: '#f778ba',
  },
  {
    id: 'ai-vibe',
    folderName: '06-ai-vibe',
    label: 'AI & 바이브코딩',
    shortDesc: '5초 생성 5시간 디버깅, 프롬프트 기도 메타',
    accentColor: '#39c5cf',
  },
  {
    id: 'code-comments',
    folderName: '07-code-comments',
    label: '전설의 주석 & 코드 밈',
    shortDesc: '고대 유언 주석, 커밋 로그 타락사, 네이밍 지옥',
    accentColor: '#58a6ff',
  },
];

export const THEMES: ThemeOption[] = [
  { id: 'dark-plus', name: 'Dark+ (기본)' },
  { id: 'one-dark', name: 'One Dark Pro' },
  { id: 'dracula', name: 'Dracula' },
  { id: 'monokai', name: 'Monokai' },
  { id: 'light-plus', name: 'Light+', badge: '눈뽕 주의 ☀️' },
];

export interface DevFortune {
  grade: string;
  title: string;
  message: string;
  luckyKey: string;
  warning: string;
}

export const DEV_FORTUNES: DevFortune[] = [
  {
    grade: '★★★★★ 대길',
    title: '무결점 원샷 LGTM의 날',
    message: '오늘 올린 PR은 nit 코멘트 하나 없이 10분 만에 승인됩니다. 빌드도 한 번에 초록불!',
    luckyKey: 'Ctrl + Shift + P',
    warning: '자만해서 금요일 배포만 안 하면 완벽합니다.',
  },
  {
    grade: '★★★★☆ 길',
    title: '레거시에서 의외의 보물 발견',
    message: '3시간 걸릴 줄 알았던 버그가 오타 한 글자 수정으로 5분 만에 해결됩니다.',
    luckyKey: 'F12 (Go to Definition)',
    warning: '너무 빨리 끝났다고 티 내면 일이 하나 더 옵니다.',
  },
  {
    grade: '★★★☆☆ 평',
    title: '아이스 아메리카노 2잔 필수',
    message: '오후 3시쯤 기획 스펙이 살짝 바뀔 수 있습니다. 침착하게 공수 산정표를 꺼내세요.',
    luckyKey: 'Ctrl + Z',
    warning: '"간단하잖아요"라는 말을 들으면 심호흡 3번 하세요.',
  },
  {
    grade: '★★☆☆☆ 소흉',
    title: '내 로컬에선 되는데... 주의보',
    message: '스테이징 환경에 올릴 때 환경변수(.env) 하나를 빼먹을 확률이 84%입니다.',
    luckyKey: 'git diff --staged',
    warning: '배포 전 .env.example과 대조를 권장합니다.',
  },
  {
    grade: '★☆☆☆☆ 대흉 (기도 필수)',
    title: '17:58 슬랙 알림 경보',
    message: '가방 지퍼를 잠그는 순간 @channel 알림이 울릴 수 있습니다. 17:55부터 자리 정리를 시작하세요.',
    luckyKey: 'Shift + Esc (일하는 척)',
    warning: '오늘만큼은 절대 운영 DB 직접 접속을 피하세요.',
  },
  {
    grade: '★★★★★ 특길',
    title: 'AI 프롬프트 원샷 성공',
    message: '오늘 AI에게 시킨 리팩토링이 환각 없이 한 번에 타입 체크까지 통과합니다!',
    luckyKey: 'Tab (자동완성)',
    warning: '그래도 커밋 전 diff는 꼭 한 번 눈으로 보세요.',
  },
];

export const PANGYO_PHRASES: Array<{ pangyo: string; korean: string }> = [
  { pangyo: '좋은 의견 감사합니다! 백로그에 잘 넣어둘게요.', korean: '절대 안 할 겁니다.' },
  { pangyo: '이 부분 얼라인이 좀 필요할 것 같아요.', korean: '니가 틀렸고 내 말이 맞음.' },
  { pangyo: '5분만 가볍게 싱크 맞출까요?', korean: '앞으로 1시간 동안 회의실 못 나갑니다.' },
  { pangyo: '리소스 확인 후 팔로업 드리겠습니다.', korean: '지금 바쁘니까 일 더 주지 마세요.' },
  { pangyo: '오너십을 가지고 주도적으로 진행해 주세요.', korean: '나도 잘 모르니 알아서 책임지세요.' },
  { pangyo: 'MVP로 가볍게 1차 오픈하죠.', korean: '일정은 반 토막, 스펙은 그대로 갑니다.' },
  { pangyo: '레거시 히스토리가 좀 깊은 부분이라서요...', korean: '건들면 망하니까 제발 모른 척 넘어가죠.' },
  { pangyo: '긍정적으로 검토해 보겠습니다.', korean: '안 된다는 뜻입니다.' },
];

export interface FakeProblem {
  id: string;
  severity: 'error' | 'warning';
  message: string;
  file: string;
  line: number;
  memeId: string;
}

export const FAKE_PROBLEMS: FakeProblem[] = [
  {
    id: 'prob-1',
    severity: 'error',
    message: '금요일 17:55 프로덕션 배포 시도가 감지되었습니다. 주말 반납 위험도 99%.',
    file: '02-deploy-ops/friday_deploy.svg',
    line: 17,
    memeId: 'friday-deploy',
  },
  {
    id: 'prob-2',
    severity: 'warning',
    message: 'TODO("임시 처리 — 나중에 수정") 주석이 1,095일째 방치되어 있습니다.',
    file: '07-code-comments/do_not_touch.ts',
    line: 10,
    memeId: 'do-not-touch-comment',
  },
  {
    id: 'prob-3',
    severity: 'warning',
    message: 'CSS z-index 값이 999999999로 설정되어 다른 모달과 충돌합니다.',
    file: '03-legacy-bug/css_overflow.svg',
    line: 42,
    memeId: 'css-overflow',
  },
  {
    id: 'prob-4',
    severity: 'error',
    message: 'DELETE 문에 WHERE 절이 누락되었습니다. 실행 전 백업을 확인하세요.',
    file: '02-deploy-ops/hotfix_prod.sql',
    line: 4,
    memeId: 'sql-without-where',
  },
];

export interface BossFile {
  name: string;
  folder: string;
  language: string;
  code: string;
}

export const BOSS_FILES: BossFile[] = [
  {
    name: 'PaymentSettlementService.ts',
    folder: 'src/services',
    language: 'TypeScript',
    code: `import { Logger } from '../infra/logger';
import { OrderRepository } from '../repositories/OrderRepository';
import { LedgerClient, SettlementBatchResult } from '../clients/LedgerClient';
import { RetryPolicy, withIdempotency } from '../utils/resilience';

export interface SettlementOptions {
  batchDate: string;
  currency: 'KRW' | 'USD';
  dryRun?: boolean;
  maxConcurrency?: number;
}

/**
 * 일별 PG 정산 대사 및 원장 반영 서비스.
 * 중복 실행 방지를 위해 Idempotency Key 기반 분산 락을 사용한다.
 */
export class PaymentSettlementService {
  private readonly logger = new Logger('PaymentSettlementService');

  constructor(
    private readonly orderRepo: OrderRepository,
    private readonly ledgerClient: LedgerClient,
    private readonly retryPolicy: RetryPolicy,
  ) {}

  async reconcileDailyBatch(options: SettlementOptions): Promise<SettlementBatchResult> {
    const lockKey = \`settlement:\${options.currency}:\${options.batchDate}\`;

    return withIdempotency(lockKey, async () => {
      const pendingOrders = await this.orderRepo.findUnsettledByDate(
        options.batchDate,
        options.currency,
      );

      this.logger.info('Loaded unsettled orders for reconciliation', {
        batchDate: options.batchDate,
        count: pendingOrders.length,
        dryRun: Boolean(options.dryRun),
      });

      let settledCount = 0;
      let mismatchCount = 0;
      const failedOrderIds: string[] = [];

      for (const order of pendingOrders) {
        const ledgerAmount = await this.retryPolicy.execute(() =>
          this.ledgerClient.fetchVerifiedAmount(order.pgTransactionId),
        );

        if (ledgerAmount !== order.capturedAmount) {
          mismatchCount += 1;
          await this.orderRepo.markDiscrepancy(order.id, {
            expected: order.capturedAmount,
            actual: ledgerAmount,
          });
          continue;
        }

        if (!options.dryRun) {
          try {
            await this.orderRepo.markSettled(order.id, options.batchDate);
            settledCount += 1;
          } catch (error) {
            failedOrderIds.push(order.id);
            this.logger.error('Failed to commit settlement state', { orderId: order.id, error });
          }
        }
      }

      return {
        batchDate: options.batchDate,
        totalProcessed: pendingOrders.length,
        settledCount,
        mismatchCount,
        failedOrderIds,
      };
    });
  }
}`,
  },
  {
    name: 'OrderRepository.ts',
    folder: 'src/repositories',
    language: 'TypeScript',
    code: `import type { Pool } from 'pg';

export interface UnsettledOrderRow {
  id: string;
  pgTransactionId: string;
  capturedAmount: number;
  currency: string;
  createdAt: Date;
}

export class OrderRepository {
  constructor(private readonly db: Pool) {}

  async findUnsettledByDate(batchDate: string, currency: string): Promise<UnsettledOrderRow[]> {
    const query = \`
      SELECT id, pg_transaction_id AS "pgTransactionId",
             captured_amount AS "capturedAmount",
             currency, created_at AS "createdAt"
      FROM payment_orders
      WHERE status = 'CAPTURED'
        AND settlement_date IS NULL
        AND currency = $1
        AND DATE(created_at AT TIME ZONE 'Asia/Seoul') = $2
      ORDER BY created_at ASC
      LIMIT 2000
    \`;

    const result = await this.db.query<UnsettledOrderRow>(query, [currency, batchDate]);
    return result.rows;
  }

  async markSettled(orderId: string, batchDate: string): Promise<void> {
    await this.db.query(
      \`UPDATE payment_orders SET status = 'SETTLED', settlement_date = $2 WHERE id = $1\`,
      [orderId, batchDate],
    );
  }

  async markDiscrepancy(orderId: string, diff: { expected: number; actual: number }): Promise<void> {
    await this.db.query(
      \`INSERT INTO settlement_discrepancies (order_id, expected_amount, actual_amount)
       VALUES ($1, $2, $3) ON CONFLICT (order_id) DO NOTHING\`,
      [orderId, diff.expected, diff.actual],
    );
  }
}`,
  },
  {
    name: 'deployment.yaml',
    folder: 'k8s/production',
    language: 'YAML',
    code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: payment-core-api
  namespace: commerce-prod
  labels:
    app: payment-core-api
    tier: backend
spec:
  replicas: 6
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 1
      maxSurge: 2
  selector:
    matchLabels:
      app: payment-core-api
  template:
    metadata:
      labels:
        app: payment-core-api
    spec:
      containers:
        - name: api
          image: ghcr.io/acme-commerce/payment-core-api:v2.18.4
          ports:
            - containerPort: 8080
          resources:
            requests:
              cpu: "500m"
              memory: "1Gi"
            limits:
              cpu: "1500m"
              memory: "2Gi"
          readinessProbe:
            httpGet:
              path: /health/ready
              port: 8080
            initialDelaySeconds: 10
            periodSeconds: 5`,
  },
];
