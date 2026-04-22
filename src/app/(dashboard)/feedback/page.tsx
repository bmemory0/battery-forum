import { Button } from "@/components/atoms/Button"
import { Card, CardContent } from "@/components/atoms/Card"
import { Badge } from "@/components/atoms/Badge"
import { Send, FileText } from "lucide-react"

export default async function FeedbackPage() {
  const period = "2026-Q2"

  return (
    <div className="flex flex-col gap-8 pb-12">
      <div className="flex justify-between items-end">
        <div>
          <div className="h-1 w-16 bg-black mb-4"></div>
          <h1 className="wds-title-2 mb-2">피드백 및 이메일 관리 — {period}</h1>
          <p className="wds-body-2 text-[var(--color-label-neutral)]">
            확정된 아젠다와 연사 리스트를 기반으로 이해관계자들에게 피드백 요청을 발송합니다.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="primary" className="gap-2">
            <Send className="w-4 h-4" /> 전체 발송
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <Card variant="feature">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="w-5 h-5 text-[var(--color-primary-normal)]" />
              <h3 className="wds-title-3">안내 이메일 템플릿</h3>
            </div>
            <div className="bg-[var(--color-bg-alternative)] p-4 rounded-xl border border-[var(--color-line-alternative)] min-h-[200px]">
              <p className="wds-body-2 text-[var(--color-label-normal)] whitespace-pre-line">
                {`안녕하세요, 이해관계자 여러분.
                
이번 2026-Q2 배터리 포럼의 아젠다 초안이 준비되었습니다.
첨부된 아젠다를 확인해 주시고, 
추가로 다루어야 할 이슈나 의견이 있으시면 회신 부탁드립니다.

[주요 아젠다]
1. 전고체 배터리 기술의 한계와 돌파구
2. LFP 글로벌 공급망 이슈

감사합니다.`}
              </p>
            </div>
            <div className="flex justify-end mt-4">
              <Button variant="outline">AI 초안 수정</Button>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4">
          <h3 className="wds-heading-2">수신 대상자 (이해관계자)</h3>
          
          <Card variant="list">
            <CardContent className="py-4 flex justify-between items-center">
              <div>
                <h4 className="wds-heading-1">임원진 그룹</h4>
                <p className="wds-body-2 text-[var(--color-label-neutral)]">총 12명</p>
              </div>
              <Badge variant="positive">발송 완료</Badge>
            </CardContent>
          </Card>
          
          <Card variant="list">
            <CardContent className="py-4 flex justify-between items-center">
              <div>
                <h4 className="wds-heading-1">현업 R&D 파트장</h4>
                <p className="wds-body-2 text-[var(--color-label-neutral)]">총 45명</p>
              </div>
              <Badge variant="neutral">대기</Badge>
            </CardContent>
          </Card>

          <Card variant="list">
            <CardContent className="py-4 flex justify-between items-center">
              <div>
                <h4 className="wds-heading-1">기획/전략 파트</h4>
                <p className="wds-body-2 text-[var(--color-label-neutral)]">총 28명</p>
              </div>
              <Badge variant="neutral">대기</Badge>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
