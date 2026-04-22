import { TopicCard } from "@/components/molecules/TopicCard"
import { Button } from "@/components/atoms/Button"
import { readJsonFile, LocalState } from "@/lib/repositories/localState"
import type { Topic } from "@/types"
import { RefreshCw, Edit2 } from "lucide-react"

export default async function TopicsPage() {
  const period = "2026-Q2"
  
  // Read topics directly from local state for server rendering
  const topics = await readJsonFile<Topic[]>(LocalState.getTopicsPath(period), [])

  return (
    <div className="flex flex-col gap-8 pb-12">
      <div className="flex justify-between items-end">
        <div>
          <div className="h-1 w-16 bg-black mb-4"></div>
          <h1 className="wds-title-2 mb-2">배터리 산업 핫이슈 — {period}</h1>
          <p className="wds-body-2 text-[var(--color-label-neutral)]">
            AI가 수집한 주요 트렌드 토픽입니다. 총점이 높은 순으로 아젠다 구성의 후보가 됩니다.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <RefreshCw className="w-4 h-4" /> 재수집
          </Button>
          <Button variant="secondary" className="gap-2">
            <Edit2 className="w-4 h-4" /> 편집
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {topics.length > 0 ? (
          topics.sort((a,b) => b.total_score - a.total_score).map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))
        ) : (
          <div className="py-12 text-center border rounded-2xl border-dashed border-[var(--color-line-normal)]">
            <p className="wds-body-1 text-[var(--color-label-neutral)]">수집된 토픽이 없습니다. AI 수집을 실행해주세요.</p>
          </div>
        )}
      </div>
    </div>
  )
}
