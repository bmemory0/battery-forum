# mySUNI Battery Forum Dashboard — CLAUDE.md

> 이 파일은 모든 세션에서 자동 참조됩니다. 수정 시 반드시 최신 상태를 유지하세요.

---

## 프로젝트 개요

**목적**: mySUNI 배터리 포럼 과정 담당자의 분기별 기획 업무(트렌드 수집 → 아젠다 → 연사 추천 → 피드백)를 AI 에이전트로 자동화하는 대시보드

**핵심 가치**: 포럼 준비 리드타임 4주 → 1주 단축, 시의성(Timeliness) 확보

---

## 주요 문서 참조

| 문서 | 경로 | 설명 |
|------|------|------|
| 상위기획서 (Plan) | [battery-forum-dashboard.plan.md](battery-forum-dashboard.plan.md) | Executive Summary, 기능 요구사항, 에이전트 구조, 일정 |
| 상세기획서 (Design) | [battery-forum-dashboard.design.md](battery-forum-dashboard.design.md) | 시스템 아키텍처, DB 스키마, API 설계, 컴포넌트 구조 |
| 디자인 시스템 | [design.md](design.md) | Wanted Design System (WDS) — 색상, 타이포그래피, 컴포넌트 |
| 부모 AGENTS.md | [../AGENTS.md](../AGENTS.md) | Next.js 15 에이전트 규칙 (반드시 준수) |

---

## 기술 스택

| 레이어 | 기술 |
|--------|------|
| Frontend | Next.js 15 (App Router) + Tailwind CSS + shadcn/ui |
| Backend | Next.js API Routes (`/api/v1/`) |
| Database | Supabase (PostgreSQL + pgvector) |
| AI | Claude API — `claude-sonnet-4-6` / `claude-opus-4-7` |
| Email | Resend |
| Scheduler | Vercel Cron |
| Package Manager | pnpm |

---

## 에이전트 구조

```
forum-orchestrator (Tier 1)
├── topic-researcher    — 배터리 산업 트렌드 수집
├── agenda-designer     — 포럼 아젠다 생성
├── speaker-recommender — 연사 후보 추천
├── feedback-manager    — 피드백 이메일·설문 관리
└── data-curator        — 데이터 저장
```

**분기별 흐름**: 트렌드 수집 → [CP-1 담당자 승인] → 아젠다+연사(병렬) → [CP-2 담당자 승인] → 피드백 → 저장

---

## 디자인 시스템 핵심 규칙 (WDS)

- **폰트**: Pretendard (전체 UI), Wanted Sans Variable (로고/디스플레이만)
- **Primary 색상**: `#0066FF` (CTA, 링크, 활성 상태)
- **Neutral**: `--color-atomic-coolNeutral-*` 계열
- **버튼**: 항상 pill shape (`border-radius: 9999px`)
- **카드**: border `1px solid rgba(112,115,124,.16)`, radius 16px(목록)/24px(피처)
- **섹션 헤더**: 4px solid black bar — WDS 시그니처 모티프
- **금지**: 그라디언트, 텍스처, 이모지 아이콘, 컬러 왼쪽 보더 카드 액센트
- **아이콘**: SVG만 (Lucide 사용 가능)
- **애니메이션**: 120–180ms, `cubic-bezier(0.22, 1, 0.36, 1)`

---

## 폴더 구조 (src/)

```
src/
├── app/
│   ├── (dashboard)/
│   │   ├── page.tsx              # 분기별 현황 (홈)
│   │   ├── topics/page.tsx       # 토픽 트래킹
│   │   ├── agenda/page.tsx       # 아젠다 편집기
│   │   ├── speakers/page.tsx     # 연사 관리
│   │   └── feedback/page.tsx     # 피드백 현황
│   └── api/v1/                   # REST API 엔드포인트
├── components/
│   ├── atoms/                    # Badge, Button, Input 등
│   ├── molecules/                # 복합 컴포넌트
│   └── organisms/                # 페이지 단위 섹션
├── lib/
│   ├── agents/                   # Claude API 에이전트
│   └── supabase/                 # DB 클라이언트
└── types/                        # TypeScript 타입 정의
```

---

## 성공 기준

| 지표 | 목표 |
|------|------|
| 분기 준비 리드타임 | ≤ 1주 |
| 토픽-수강생 정합도 | ≥ 80% |
| 포럼 만족도 | ≥ 4.0/5.0 |
| 연사 추천 채택률 | ≥ 50% |
| 피드백 응답률 | ≥ 30% |

---

## 필수 준수 사항

1. **Next.js 15**: `../AGENTS.md` 규칙 반드시 준수 — App Router 컨벤션, 최신 API 사용
2. **Human-in-the-loop**: CP-1, CP-2 체크포인트는 자동화 불가 — 담당자 수동 승인 필수
3. **연사 DB 삭제 금지**: 분기를 넘어 누적 관리
4. **환경변수**: API 키는 반드시 환경변수로 관리 (코드에 하드코딩 금지)
5. **Supabase 연결 전**: `.claude/state/` 파일이 단일 진실 공급원
6. **에러 처리**: AI 에이전트 실패 시 수동 입력 fallback 제공
