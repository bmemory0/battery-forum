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
  cycle_id         UUID REFERENCES quarterly_cycles(id) ON DELETE CASCADE,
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
  cycle_id        UUID REFERENCES quarterly_cycles(id) ON DELETE CASCADE,
  forum_title     TEXT,
  theme           TEXT,
  rationale       TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- 아젠다 세션
CREATE TABLE sessions (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agenda_id           UUID REFERENCES agendas(id) ON DELETE CASCADE,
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
  session_id          UUID REFERENCES sessions(id) ON DELETE CASCADE,
  speaker_id          UUID REFERENCES speakers(id) ON DELETE CASCADE,
  cycle_id            UUID REFERENCES quarterly_cycles(id) ON DELETE CASCADE,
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
  cycle_id        UUID REFERENCES quarterly_cycles(id) ON DELETE CASCADE,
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
