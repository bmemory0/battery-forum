import { NextResponse } from "next/server"
import { LocalState, writeJsonFile, readJsonFile } from "@/lib/repositories/localState"
import { agentClient } from "@/infrastructure/ai/GeminiAgentClient"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { agent, period } = body

    if (!agent || !period) {
      return NextResponse.json({ error: { message: "Agent and period are required." } }, { status: 400 })
    }

    let resultData = null

    if (agent === "topic-researcher") {
      const generatedTopics = await agentClient.runTopicResearcher(period)
      
      // Ensure date strings are added if missing
      const topicsWithDates = generatedTopics.map((t: any) => ({
        ...t,
        created_at: new Date().toISOString()
      }))
      
      await writeJsonFile(LocalState.getTopicsPath(period), topicsWithDates)
      resultData = topicsWithDates

    } else if (agent === "agenda-designer") {
      // First, read the collected topics
      const topics = await readJsonFile(LocalState.getTopicsPath(period), [])
      
      const generatedAgendaData = await agentClient.runAgendaDesigner(period, topics)
      
      // Ensure date strings are added
      if (generatedAgendaData.agenda) {
        generatedAgendaData.agenda.created_at = new Date().toISOString()
      }
      
      await writeJsonFile(LocalState.getAgendaPath(period), generatedAgendaData)
      resultData = generatedAgendaData
    } else {
      return NextResponse.json({ error: { message: `Unknown agent: ${agent}` } }, { status: 400 })
    }

    return NextResponse.json({ data: resultData })
  } catch (error) {
    console.error("Agent Run Error:", error)
    return NextResponse.json({ error: { message: "Internal Server Error" } }, { status: 500 })
  }
}

