import { Button } from "@/components/atoms/Button"
import { Card, CardContent } from "@/components/atoms/Card"
import { Badge } from "@/components/atoms/Badge"
import { ScoreBar } from "@/components/atoms/ScoreBar"
import { Users, Mail, CheckCircle2 } from "lucide-react"

export default async function SpeakersPage() {
  const period = "2026-Q2"
  
  // Mock Data for Speakers
  const recommendations = [
    {
      id: "r1",
      session_title: "[Session 1] 전고체 배터리 기술의 한계와 돌파구",
      speaker: {
        name: "박배터",
        title: "교수",
        affiliation: "한국대학교 에너지공학과"
      },
      match_score: 92,
      scores: {
        expertise: 9.0,
        recency: 8.5,
        practicality: 8.0,
        availability: 6.5
      },
      status: "candidate" // candidate, contacted, confirmed
    },
    {
      id: "r2",
      session_title: "[Session 2] LFP 글로벌 공급망 이슈",
      speaker: {
        name: "김공급",
        title: "수석연구원",
        affiliation: "글로벌배터리연구소"
      },
      match_score: 88,
      scores: {
        expertise: 8.5,
        recency: 9.0,
        practicality: 9.5,
        availability: 8.0
      },
      status: "contacted"
    }
  ]

  return (
    <div className="flex flex-col gap-8 pb-12">
      <div className="flex justify-between items-end">
        <div>
          <div className="h-1 w-16 bg-black mb-4"></div>
          <h1 className="wds-title-2 mb-2">연사 관리 — {period}</h1>
          <p className="wds-body-2 text-[var(--color-label-neutral)]">
            각 세션에 적합한 연사를 AI가 추천하고 섭외 상태를 관리합니다.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Users className="w-4 h-4" /> AI 연사 추천
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        {recommendations.map((rec) => (
          <div key={rec.id} className="flex flex-col gap-3">
            <h3 className="wds-heading-1 text-[var(--color-label-strong)]">{rec.session_title}</h3>
            
            <Card variant="list">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="wds-title-3">{rec.speaker.name} {rec.speaker.title}</h4>
                      <Badge variant={rec.status === 'contacted' ? 'cautionary' : 'neutral'}>
                        {rec.status === 'contacted' ? '컨택 진행중' : '후보'}
                      </Badge>
                    </div>
                    <p className="wds-body-2 text-[var(--color-label-neutral)]">{rec.speaker.affiliation}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="wds-label-2 text-[var(--color-label-neutral)]">매칭률</span>
                    <span className="wds-display-3 text-[var(--color-primary-normal)]">{rec.match_score}%</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-x-12 gap-y-3 mb-6 bg-[var(--color-bg-alternative)] p-4 rounded-xl">
                  <ScoreBar label="전문성" score={rec.scores.expertise} />
                  <ScoreBar label="최신성" score={rec.scores.recency} />
                  <ScoreBar label="실용성" score={rec.scores.practicality} />
                  <ScoreBar label="섭외가능성" score={rec.scores.availability} />
                </div>

                <div className="flex justify-end gap-3">
                  <Button variant="outline" className="gap-2">
                    <CheckCircle2 className="w-4 h-4" /> 확정 처리
                  </Button>
                  <Button variant="primary" className="gap-2">
                    <Mail className="w-4 h-4" /> 섭외 메일 초안 작성 (AI)
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}
