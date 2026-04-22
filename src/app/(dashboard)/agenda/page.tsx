import { Button } from "@/components/atoms/Button"
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/atoms/Card"
import { Badge } from "@/components/atoms/Badge"
import { readJsonFile, LocalState } from "@/lib/repositories/localState"
import type { Agenda, Session } from "@/types"
import { Wand2, Save } from "lucide-react"

export default async function AgendaPage() {
  const period = "2026-Q2"
  
  // Try to read agenda data (we'll assume the mock saves { agenda, sessions } or just agenda for now)
  const data = await readJsonFile<any>(LocalState.getAgendaPath(period), null)
  
  const agenda: Agenda | null = data?.agenda || (data?.id ? data : null)
  const sessions: Session[] = data?.sessions || [
    {
      id: "s1", agenda_id: "a1", session_id: "S1",
      title: "전고체 배터리 기술의 한계와 돌파구",
      key_question: "양산 시점은 언제가 될 것인가?",
      learning_objectives: ["전고체 기술 스택 이해", "경쟁사 로드맵 분석"],
      suggested_format: "패널 토의",
      duration_minutes: 40,
      time_slot: "09:00 - 09:40",
      source_topic_ids: ["t1"]
    },
    {
      id: "s2", agenda_id: "a1", session_id: "S2",
      title: "LFP 글로벌 공급망 이슈",
      key_question: "중국 의존도를 어떻게 낮출 것인가?",
      learning_objectives: ["핵심 광물 공급망 파악", "탈중국화 전략 모델링"],
      suggested_format: "전문가 강연",
      duration_minutes: 30,
      time_slot: "09:40 - 10:10",
      source_topic_ids: ["t2"]
    }
  ]

  return (
    <div className="flex flex-col gap-8 pb-12">
      <div className="flex justify-between items-end">
        <div>
          <div className="h-1 w-16 bg-black mb-4"></div>
          <h1 className="wds-title-2 mb-2">포럼 아젠다 편집기 — {period}</h1>
          <p className="wds-body-2 text-[var(--color-label-neutral)]">
            토픽 기반으로 구성된 아젠다와 세션을 편집합니다.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Wand2 className="w-4 h-4" /> AI 초안 생성
          </Button>
          <Button variant="primary" className="gap-2">
            <Save className="w-4 h-4" /> 저장
          </Button>
        </div>
      </div>

      {!agenda ? (
        <div className="py-12 text-center border rounded-2xl border-dashed border-[var(--color-line-normal)]">
          <p className="wds-body-1 text-[var(--color-label-neutral)]">아젠다가 없습니다. AI 초안 생성을 실행해주세요.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {/* Agenda Overview */}
          <Card variant="feature">
            <CardHeader>
              <CardDescription>포럼 주제</CardDescription>
              <CardTitle className="text-[20px]">{agenda.forum_title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                <div>
                  <span className="wds-label-2 text-[var(--color-label-neutral)] block mb-1">핵심 테마</span>
                  <p className="wds-body-2">{agenda.theme}</p>
                </div>
                <div>
                  <span className="wds-label-2 text-[var(--color-label-neutral)] block mb-1">기획 의도 (Rationale)</span>
                  <p className="wds-body-2">{agenda.rationale}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <h2 className="wds-heading-2 mt-4">세션 구성 ({sessions.length})</h2>

          {/* Sessions */}
          <div className="flex flex-col gap-4">
            {sessions.map((session) => (
              <Card key={session.id} variant="list">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    <div className="w-[80px] shrink-0 border-r border-[var(--color-line-alternative)]">
                      <span className="wds-title-3 text-[var(--color-primary-normal)]">{session.session_id}</span>
                      <p className="wds-caption-1 text-[var(--color-label-neutral)] mt-1">{session.time_slot}</p>
                    </div>
                    <div className="flex-1 flex flex-col gap-3">
                      <div>
                        <h3 className="wds-heading-1 mb-1">{session.title}</h3>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="neutral">{session.suggested_format}</Badge>
                          <Badge variant="neutral">{session.duration_minutes}분</Badge>
                          {session.source_topic_ids.map(tid => (
                            <Badge key={tid} variant="primary">출처: #{tid.replace('t','')}</Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="mt-2 bg-[var(--color-bg-alternative)] p-4 rounded-xl">
                        <span className="wds-label-2 text-[var(--color-label-neutral)] block mb-1">Key Question</span>
                        <p className="wds-body-2 font-medium">{session.key_question}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
