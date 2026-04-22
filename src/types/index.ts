export interface QuarterlyCycle {
  id: string
  period: string // "2026-Q2"
  status: "pending" | "topic_collected" | "agenda_designed" | "completed"
  cp1_approved_at: string | null
  cp2_approved_at: string | null
  started_at: string
  completed_at: string | null
}

export interface Topic {
  id: string
  cycle_id: string
  rank: number
  title: string
  summary: string
  urgency: number // 0.0 - 10.0
  industry_impact: number
  knowledge_gap: number
  audience_relevance: number
  total_score: number
  sources: Array<{ title: string; url: string }>
  key_questions: string[]
  created_at: string
}

export interface Agenda {
  id: string
  cycle_id: string
  forum_title: string
  theme: string
  rationale: string
  created_at: string
}

export interface Session {
  id: string
  agenda_id: string
  session_id: string // "S1", "S2"
  title: string
  key_question: string
  learning_objectives: string[]
  suggested_format: string
  duration_minutes: number
  time_slot: string
  source_topic_ids: string[]
}

export interface Speaker {
  id: string
  name: string
  affiliation: string
  title: string
  expertise_tags: string[]
  contact_hint: string
  engagement_history: Array<{ cycle: string; session: string; status: string }>
  created_at: string
  updated_at: string
}

export interface SpeakerRecommendation {
  id: string
  session_id: string
  speaker_id: string
  cycle_id: string
  rank: number
  expertise_match: number
  recency: number
  practicality: number
  availability_signal: number
  total_score: number
  talk_type: string
  status: "candidate" | "contacted" | "confirmed" | "declined"
  recent_activities: string[]
}
