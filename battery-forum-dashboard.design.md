# 상세기획서 — mySUNI Battery Forum 과정 관리 대시보드

> **문서 유형**: Design (상세기획서)
> **작성일**: 2026-04-21
> **버전**: v1.0
> **상태**: Draft
> **연관 상위기획서**: `docs/01-plan/features/battery-forum-dashboard.plan.md`

---

## Context Anchor (상위기획서 연계)

| 항목 | 내용 |
|------|------|
| **WHY** | 배터리 산업 트렌드 변화 속도에 맞춰 포럼 기획의 시의성을 AI로 확보 |
| **WHO** | mySUNI 과정 담당자 (주), 수강생·자문위원 (피드백 제공자) |
| **RISK** | AI 정확도 / 연사 DB 초기 부족 / 이메일 법적 이슈 |
| **SUCCESS** | 리드타임 1주 이하 / 정합도 80% 이상 / 만족도 4.0 이상 |
| **SCOPE** | 트렌드 수집 → 아젠다 → 연사 → 피드백 → 저장 사이클 |

---

## 1. 시스템 아키텍처

### 1.1 전체 구조 (Pragmatic Balance — Option C 채택)

```
┌─────────────────────────────────────────────┐
│              Next.js 15 App                 │
│  ┌───────────┐  ┌──────────────────────┐    │
│  │  App UI   │  │   API Routes         │    │
│  │ (React)   │  │ /api/v1/cycles       │    │
│  │           │  │ /api/v1/topics       │    │
│  │ Dashboard │  │ /api/v1/agendas      │    │
│  │ Views     │  │ /api/v1/speakers     │    │
│  │           │  │ /api/v1/feedback     │    │
│  └───────────┘  │ /api/v1/agents/run   │    │
│                 └──────────┬───────────┘    │
└────────────────────────────┼────────────────┘
                             │
          ┌──────────────────┼──────────────────┐
          │                  │                  │
          ▼                  ▼                  ▼
   ┌─────────────┐  ┌──────────────┐  ┌────────────────┐
   │  Supabase   │  │ Claude API   │  │  Resend API    │
   │ PostgreSQL  │  │ Agent Layer  │  │  (Email)       │
   │ + pgvector  │  │              │  └────────────────┘
   └─────────────┘  │ forum-orch.  │
                    │ topic-res.   │
                    │ agenda-des.  │
                    │ speaker-rec. │
                    │ feedback-mgr │
                    │ data-curator │
                    └──────────────┘
```

### 1.2 폴더 구조 (클린 아키텍처 + Atomic Design)

```
src/
├── app/
│   ├── (dashboard)/
│   │   ├── page.tsx                    # 대시보드 홈 (분기별 현황)
│   │   ├── topics/page.tsx             # 토픽 트래킹
│   │   ├── agenda/page.tsx             # 아젠다 편집기
│   │   ├── speakers/page.tsx           # 연사 관리
│   │   └── feedback/page.tsx           # 피드백 현황
│   ├── api/
│   │   └── v1/
│   │       ├── cycles/route.ts
│   │       ├── topics/route.ts
│   │       ├── agendas/route.ts
│   │       ├── speakers/route.ts
│   │       ├── feedback/route.ts
│   │       └── agents/run/route.ts     # 에이전트 실행 트리거
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── atoms/
│   │   ├── Badge.tsx                   # 상태 배지 (진행중/완료/대기)
│   │   ├── ScoreBar.tsx                # 점수 시각화 바
│   │   └── StatusIcon.tsx             # 체크포인트 상태 아이콘
│   ├── molecules/
│   │   ├── TopicCard.tsx              # 토픽 카드 (점수 포함)
│   │   ├── SessionCard.tsx            # 아젠다 세션 카드
│   │   ├── SpeakerCard.tsx            # 연사 후보 카드
│   │   └── CheckpointBanner.tsx       # CP-1/CP-2 승인 배너
│   ├── organisms/
│   │   ├── CycleProgress.tsx          # 분기 진행 단계 표시
│   │   ├── TopicList.tsx              # 토픽 목록
│   │   ├── AgendaEditor.tsx           # 아젠다 편집기
│   │   ├── SpeakerList.tsx            # 연사 목록
│   │   └── FeedbackSummary.tsx        # 피드백 요약
│   └── templates/
│       ├── DashboardLayout.tsx        # 사이드바 + 헤더
│       └── PageContainer.tsx
├── domain/
│   ├── entities/
│   │   ├── Topic.ts                   # 토픽 엔티티
│   │   ├── Agenda.ts                  # 아젠다 엔티티
│   │   ├── Speaker.ts                 # 연사 엔티티
│   │   └── QuarterlyCycle.ts         # 분기 사이클 엔티티
│   └── usecases/
│       ├── StartQuarterlyCycle.ts
│       ├── ApproveTopics.ts
│       ├── ApproveAgenda.ts
│       └── SendFeedback.ts
├── application/
│   ├── services/
│   │   ├── CycleService.ts
│   │   ├── TopicService.ts
│   │   ├── AgendaService.ts
│   │   └── SpeakerService.ts
│   └── agents/
│       └── AgentRunner.ts             # Claude API 에이전트 호출
├── infrastructure/
│   ├── supabase/
│   │   ├── client.ts
│   │   └── repositories/
│   │       ├── CycleRepository.ts
│   │       ├── TopicRepository.ts
│   │       ├── AgendaRepository.ts
│   │       └── SpeakerRepository.ts
│   ├── ai/
│   │   └── GeminiAgentClient.ts       # Google GenAI SDK 래퍼
│   └── resend/
│       └── EmailService.ts
└── lib/
    ├── utils.ts
    └── constants.ts
```

---

## 2. 데이터 모델 (Supabase Schema)

### 2.1 핵심 테이블

```sql
-- 분기별 사이클
CREATE TABLE quarterly_cycles (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  period      VARCHAR(7) NOT NULL UNIQUE,  -- "2026-Q2"
  status      VARCHAR(20) DEFAULT 'pending', -- pending/topic_collected/agenda_designed/completed
  cp1_approved_at TIMESTAMPTZ,
  cp2_approved_at TIMESTAMPTZ,
  started_at  TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

-- 배터리 산업 토픽
CREATE TABLE topics (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cycle_id         UUID REFERENCES quarterly_cycles(id),
  rank             INTEGER,
  title            TEXT NOT NULL,
  summary          TEXT,
  urgency          DECIMAL(3,1),          -- 0.0 ~ 10.0
  industry_impact  DECIMAL(3,1),
  knowledge_gap    DECIMAL(3,1),
  audience_relevance DECIMAL(3,1),
  total_score      DECIMAL(3,1),
  sources          JSONB DEFAULT '[]',
  key_questions    JSONB DEFAULT '[]',
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

-- 포럼 아젠다
CREATE TABLE agendas (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cycle_id        UUID REFERENCES quarterly_cycles(id),
  forum_title     TEXT,
  theme           TEXT,
  rationale       TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- 아젠다 세션
CREATE TABLE sessions (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agenda_id           UUID REFERENCES agendas(id),
  session_id          VARCHAR(10),        -- "S1", "S2"
  title               TEXT,
  key_question        TEXT,
  learning_objectives JSONB DEFAULT '[]',
  suggested_format    VARCHAR(50),
  duration_minutes    INTEGER,
  time_slot           VARCHAR(20),
  source_topic_ids    JSONB DEFAULT '[]'
);

-- 연사 마스터 DB (분기를 넘어 누적)
CREATE TABLE speakers (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            TEXT NOT NULL,
  affiliation     TEXT,
  title           TEXT,
  expertise_tags  TEXT[],
  contact_hint    TEXT,
  engagement_history JSONB DEFAULT '[]',  -- [{cycle, session, status}]
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- 연사 추천 (분기+세션별)
CREATE TABLE speaker_recommendations (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id          UUID REFERENCES sessions(id),
  speaker_id          UUID REFERENCES speakers(id),
  cycle_id            UUID REFERENCES quarterly_cycles(id),
  rank                INTEGER,
  expertise_match     DECIMAL(3,1),
  recency             DECIMAL(3,1),
  practicality        DECIMAL(3,1),
  availability_signal DECIMAL(3,1),
  total_score         DECIMAL(3,1),
  talk_type           VARCHAR(30),
  status              VARCHAR(20) DEFAULT 'candidate', -- candidate/contacted/confirmed/declined
  recent_activities   JSONB DEFAULT '[]'
);

-- 피드백 캠페인
CREATE TABLE feedback_campaigns (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cycle_id        UUID REFERENCES quarterly_cycles(id),
  type            VARCHAR(1),             -- A/B/C
  target_group    TEXT,
  subject_template TEXT,
  body_template   TEXT,
  send_schedule   TIMESTAMPTZ,
  sent_at         TIMESTAMPTZ,
  recipient_count INTEGER DEFAULT 0,
  response_count  INTEGER DEFAULT 0
);

-- 이해관계자
CREATE TABLE stakeholders (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  email       TEXT UNIQUE,
  group_type  VARCHAR(20),  -- student/advisor/operator
  active      BOOLEAN DEFAULT TRUE
);
```

### 2.2 로컬 파일 구조 (.claude/state/)

```
.claude/state/
├── quarterly/
│   └── {YYYY-Q#}/
│       ├── 01_topics.json          # 토픽 수집 결과
│       ├── 02_agenda.json          # 아젠다
│       ├── 03_speakers.json        # 연사 후보
│       ├── 04_feedback_campaign.json
│       ├── 04_feedback_analysis.json
│       └── 99_summary.json
├── stakeholders.json
├── speaker_database.json
└── metrics.json
```

---

## 3. API 설계

### 3.1 REST API 엔드포인트

```
[분기 사이클]
GET    /api/v1/cycles                   # 전체 분기 목록
POST   /api/v1/cycles                   # 새 분기 시작
GET    /api/v1/cycles/:period           # 특정 분기 상세
PATCH  /api/v1/cycles/:period/approve   # CP-1 / CP-2 승인

[토픽]
GET    /api/v1/cycles/:period/topics    # 해당 분기 토픽 목록
POST   /api/v1/cycles/:period/topics    # 토픽 수동 추가

[아젠다]
GET    /api/v1/cycles/:period/agenda    # 해당 분기 아젠다
PUT    /api/v1/cycles/:period/agenda    # 아젠다 수정

[연사]
GET    /api/v1/speakers                 # 연사 DB 전체
GET    /api/v1/cycles/:period/speakers  # 해당 분기 추천 연사
PATCH  /api/v1/cycles/:period/speakers/:id/status  # 섭외 상태 변경

[피드백]
GET    /api/v1/cycles/:period/feedback  # 피드백 캠페인 현황
POST   /api/v1/cycles/:period/feedback/send  # 피드백 발송

[에이전트 실행]
POST   /api/v1/agents/run               # 에이전트 실행 트리거
  body: { agent: "topic-researcher" | "agenda-designer" | ..., period: "2026-Q2" }
```

---

## 4. 대시보드 화면 설계

### 4.1 메인 화면 — 분기별 현황

```
┌─────────────────────────────────────────────────────────┐
│  mySUNI Battery Forum  [2026-Q2 ▼]          [+ 새 분기] │
├────────────────┬────────────────────────────────────────┤
│                │                                        │
│  [nav]         │  [분기 진행 현황]                       │
│  • 현황         │  ────────────────────────────────────  │
│  • 토픽         │  트렌드 수집 ✅ → CP-1 ✅ → 아젠다 🔄  │
│  • 아젠다       │  → CP-2 ⏳ → 피드백 ⏳                 │
│  • 연사         │                                        │
│  • 피드백       │  [CP-2 승인 필요]  ──────────────────  │
│                │  아젠다 4개 세션 / 연사 12명 후보       │
│                │  [아젠다 검토하기] [연사 검토하기]       │
│                │  [승인하고 피드백 발송]                  │
│                │                                        │
│                │  [주요 지표]                            │
│                │  수집 토픽: 10개 | 세션: 4개           │
│                │  연사 후보: 12명 | 발송 예정: 150명     │
│                │                                        │
└────────────────┴────────────────────────────────────────┘
```

### 4.2 토픽 트래킹 화면

```
┌─────────────────────────────────────────────────────────┐
│  배터리 산업 핫이슈 — 2026-Q2          [재수집] [편집]   │
├─────────────────────────────────────────────────────────┤
│  #1  전고체 배터리 양산 가능성          총점: 8.7        │
│      긴급성 ████████░ 9  | 산업영향 ████████░ 8         │
│      지식갭 ████████░ 8  | 관련도  █████████ 9          │
│      > 삼성SDI·도요타 2027년 양산 발표로 업계 주목...   │
│  ─────────────────────────────────────────────────────  │
│  #2  리튬인산철(LFP) 국내 생산 전략     총점: 8.4        │
│  ...                                                    │
└─────────────────────────────────────────────────────────┘
```

### 4.3 아젠다 편집기 화면

```
┌─────────────────────────────────────────────────────────┐
│  포럼 아젠다 — 2026-Q2                [저장] [초기화]    │
│  제목: [배터리 산업의 Next Step: 기술·시장·전략의 교차점] │
├─────────────────────────────────────────────────────────┤
│  [S1] 09:30-11:00    기술 세션                          │
│  Key Q: 전고체 배터리 양산, 언제 실현 가능한가?          │
│  형식: 강의 + Q&A | 90분                                 │
│  연결 토픽: #1 전고체 배터리, #5 차세대 소재             │
│  학습목표: [편집가능]                                    │
│  ─────────────────────────────────────────────────────  │
│  [+ 세션 추가]                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 5. 에이전트 실행 플로우 (기술 상세)

### 5.1 에이전트 호출 방식

```typescript
// src/infrastructure/ai/GeminiAgentClient.ts
import { GoogleGenAI } from "@google/genai";

export class GeminiAgentClient {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
  }

  private async generate(model: string, systemInstruction: string, userPrompt: string): Promise<string> {
    const response = await this.ai.models.generateContent({
      model,
      config: { systemInstruction, maxOutputTokens: 8192 },
      contents: userPrompt,
    });
    return response.text ?? "";
  }
}

// 에이전트별 모델 매핑
// gemini-2.5-pro   → 고복잡도 (orchestrator, agenda-designer)
// gemini-2.5-flash → 균형형 (topic-researcher, speaker-recommender)
// gemini-2.0-flash → 경량 유틸리티 (feedback-manager, data-curator)
const MODEL_MAP: Record<string, string> = {
  "forum-orchestrator":   "gemini-2.5-pro",
  "topic-researcher":     "gemini-2.5-flash",
  "agenda-designer":      "gemini-2.5-pro",
  "speaker-recommender":  "gemini-2.5-flash",
  "feedback-manager":     "gemini-2.0-flash",
  "data-curator":         "gemini-2.0-flash",
};
```

### 5.2 분기 사이클 실행 순서

```typescript
// src/application/services/CycleService.ts
async startQuarterlyCycle(period: string): Promise<void> {
  // 1. 분기 초기화
  await this.cycleRepo.create(period);

  // 2. 트렌드 수집 (topic-researcher)
  const topics = await this.agentRunner.run("topic-researcher", { period });
  await this.topicRepo.saveBatch(topics);

  // 3. CP-1: 담당자 승인 대기 (UI에서 처리)
  // → PATCH /api/v1/cycles/:period/approve?checkpoint=1

  // 4. 아젠다 + 연사 병렬 실행
  const [agenda, speakers] = await Promise.all([
    this.agentRunner.run("agenda-designer", { period }),
    this.agentRunner.run("speaker-recommender", { period }),
  ]);

  // 5. CP-2: 담당자 승인 대기 (UI에서 처리)
  // → PATCH /api/v1/cycles/:period/approve?checkpoint=2

  // 6. 피드백 발송
  await this.agentRunner.run("feedback-manager", { period });

  // 7. 데이터 저장
  await this.agentRunner.run("data-curator", { period });
}
```

---

## 6. 환경 변수

```bash
# .env.local
GEMINI_API_KEY=AIza...
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_KEY=eyJ...
RESEND_API_KEY=re_...
```

---

## 7. 개발 컨벤션

### 7.1 파일 네이밍
- 컴포넌트: `PascalCase.tsx` (예: `TopicCard.tsx`)
- 서비스/훅/유틸: `camelCase.ts` (예: `cycleService.ts`)
- 상수: `UPPER_SNAKE_CASE` (예: `MAX_TOPICS_PER_CYCLE = 10`)

### 7.2 API 응답 형식
```typescript
// 성공
{ data: T, meta?: { total: number, page: number } }

// 에러
{ error: { code: string, message: string } }
```

### 7.3 상태 관리
- 서버 상태: React Query (tanstack/query)
- 클라이언트 상태: Zustand (간단한 UI 상태)
- 폼: React Hook Form + Zod

---

## 8. 테스트 계획

| 레벨 | 대상 | 도구 |
|------|------|------|
| L1 (API) | /api/v1/* 엔드포인트 | curl / Vitest |
| L2 (UI) | 대시보드 주요 인터랙션 | Playwright |
| L3 (E2E) | 분기 사이클 전체 흐름 | Playwright |
| L4 (에이전트) | 에이전트 출력 검증 | 수동 + JSON Schema |

---

## 9. 구현 순서 (Session Guide)

| Module | 내용 | 예상 시간 |
|--------|------|---------|
| M-1 | 프로젝트 셋업 (Next.js + Supabase + 환경변수) | 4h |
| M-2 | DB 스키마 마이그레이션 + Repository 레이어 | 4h |
| M-3 | Claude API 에이전트 클라이언트 + topic-researcher 연동 | 6h |
| M-4 | 분기 사이클 API (CRUD + 체크포인트 승인) | 4h |
| M-5 | agenda-designer + speaker-recommender 연동 | 6h |
| M-6 | 대시보드 UI (분기 현황 + 토픽 뷰) | 6h |
| M-7 | 아젠다 편집기 + 연사 관리 UI | 6h |
| M-8 | feedback-manager + Resend 이메일 연동 | 4h |
| M-9 | 통합 테스트 + 버그 수정 | 8h |

---

*이 문서를 기반으로 `/pdca do battery-forum-dashboard` 로 구현을 시작하세요.*
