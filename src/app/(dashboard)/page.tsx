import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/atoms/Card"
import { Badge } from "@/components/atoms/Badge"
import { Button } from "@/components/atoms/Button"

export default function DashboardHome() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        {/* Section Header with 4px black bar motif */}
        <div className="h-1 w-16 bg-black mb-4"></div>
        <h1 className="wds-title-2 mb-2">분기 진행 현황</h1>
        <p className="wds-body-2 text-[var(--color-label-neutral)]">2026년 2분기 배터리 포럼 준비 상태입니다.</p>
      </div>

      {/* Progress Card */}
      <Card variant="feature">
        <CardContent className="pt-6">
          <div className="flex items-center gap-4 text-sm font-medium">
            <span className="flex items-center gap-2 text-[var(--color-status-positive)]">
              트렌드 수집 <Badge variant="positive">완료</Badge>
            </span>
            <span className="text-[var(--color-line-normal)]">→</span>
            <span className="flex items-center gap-2 text-[var(--color-status-positive)]">
              CP-1 <Badge variant="positive">완료</Badge>
            </span>
            <span className="text-[var(--color-line-normal)]">→</span>
            <span className="flex items-center gap-2 text-[var(--color-primary-normal)]">
              아젠다 <Badge variant="primary">진행중</Badge>
            </span>
            <span className="text-[var(--color-line-normal)]">→</span>
            <span className="flex items-center gap-2 text-[var(--color-label-disable)]">
              CP-2 <Badge variant="neutral">대기</Badge>
            </span>
            <span className="text-[var(--color-line-normal)]">→</span>
            <span className="flex items-center gap-2 text-[var(--color-label-disable)]">
              피드백 <Badge variant="neutral">대기</Badge>
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Action needed Banner */}
      <Card variant="list" className="border-[var(--color-primary-normal)] bg-[var(--color-primary-alt)]">
        <CardContent className="flex items-center justify-between pt-6">
          <div>
            <h3 className="wds-title-3 text-[var(--color-primary-heavy)] mb-1">아젠다 및 연사 검토 필요 (CP-2)</h3>
            <p className="wds-body-2 text-[var(--color-primary-strong)]">아젠다 4개 세션과 연사 후보 12명이 추천되었습니다.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">아젠다 검토</Button>
            <Button variant="outline">연사 검토</Button>
            <Button variant="primary">승인 및 피드백 발송</Button>
          </div>
        </CardContent>
      </Card>

      {/* Metrics */}
      <div className="grid grid-cols-4 gap-4">
        <MetricCard title="수집된 토픽" value="10" label="개" />
        <MetricCard title="구성된 세션" value="4" label="개" />
        <MetricCard title="연사 후보" value="12" label="명" />
        <MetricCard title="발송 예정" value="150" label="명" />
      </div>
    </div>
  )
}

function MetricCard({ title, value, label }: { title: string, value: string, label: string }) {
  return (
    <Card variant="list">
      <CardHeader className="pb-2">
        <CardDescription>{title}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-1">
          <span className="wds-display-3">{value}</span>
          <span className="wds-label-1 text-[var(--color-label-neutral)]">{label}</span>
        </div>
      </CardContent>
    </Card>
  )
}
