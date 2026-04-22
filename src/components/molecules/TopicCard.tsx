import * as React from "react"
import { Card, CardContent } from "@/components/atoms/Card"
import { Badge } from "@/components/atoms/Badge"
import { ScoreBar } from "@/components/atoms/ScoreBar"
import type { Topic } from "@/types"

export function TopicCard({ topic }: { topic: Topic }) {
  return (
    <Card variant="list">
      <CardContent className="pt-6 flex flex-col gap-4">
        {/* Header Area */}
        <div className="flex items-start justify-between">
          <div className="flex gap-3">
            <span className="wds-title-3 text-[var(--color-primary-normal)]">#{topic.rank}</span>
            <div>
              <h3 className="wds-title-3 mb-1">{topic.title}</h3>
              <p className="wds-body-2 text-[var(--color-label-neutral)]">{topic.summary}</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="wds-label-2 text-[var(--color-label-neutral)]">총점</span>
            <span className="wds-display-3 text-[var(--color-label-strong)]">{topic.total_score.toFixed(1)}</span>
          </div>
        </div>
        
        {/* Divider */}
        <div className="h-px w-full bg-[var(--color-line-alternative)]" />
        
        {/* Details Area */}
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-5 flex flex-col gap-2 border-r border-[var(--color-line-alternative)] pr-6">
            <ScoreBar label="긴급성" score={topic.urgency} />
            <ScoreBar label="산업영향" score={topic.industry_impact} />
            <ScoreBar label="지식갭" score={topic.knowledge_gap} />
            <ScoreBar label="관련도" score={topic.audience_relevance} />
          </div>
          <div className="col-span-7 flex flex-col gap-3">
            <div>
              <span className="wds-label-2 text-[var(--color-label-neutral)] block mb-1">Key Question</span>
              <ul className="list-disc list-inside space-y-1">
                {topic.key_questions.map((q, i) => (
                  <li key={i} className="wds-body-2 text-[var(--color-label-strong)]">{q}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
