import { GoogleGenAI, Type } from "@google/genai"

export class GeminiAgentClient {
  private ai: GoogleGenAI

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! })
  }

  // Helper function to return topic-researcher results
  async runTopicResearcher(period: string) {
    const systemInstruction = `
You are the "topic-researcher" for the mySUNI Battery Forum.
Your job is to identify the top 3-5 most critical battery industry trends and topics for the given quarter.
Return the result strictly as a JSON array of objects, matching this exact schema:
[
  {
    "id": "unique-topic-id",
    "cycle_id": "${period}",
    "rank": 1,
    "title": "Topic Title",
    "summary": "Brief summary",
    "urgency": 9.5, // Float 0-10
    "industry_impact": 8.0, // Float 0-10
    "knowledge_gap": 7.5, // Float 0-10
    "audience_relevance": 9.0, // Float 0-10
    "total_score": 8.5, // Float 0-10
    "sources": [],
    "key_questions": ["What is the main question?"]
  }
]
No markdown wrapping, just the raw JSON array.
`
    const prompt = `Research battery trends for ${period} and generate the top 3 topics.`

    const response = await this.ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
      contents: prompt,
    })

    try {
      const text = response.text || "[]"
      return JSON.parse(text)
    } catch (e) {
      console.error("Failed to parse Gemini response", e)
      return []
    }
  }

  // Helper function to return agenda-designer results
  async runAgendaDesigner(period: string, topics: any[]) {
    const systemInstruction = `
You are the "agenda-designer" for the mySUNI Battery Forum.
Based on the collected topics, design the overall forum agenda and specific sessions.
Return the result strictly as a JSON object matching this schema:
{
  "agenda": {
    "id": "agenda-uuid",
    "cycle_id": "${period}",
    "forum_title": "Main Forum Title",
    "theme": "Overall theme",
    "rationale": "Why this theme was chosen"
  },
  "sessions": [
    {
      "id": "session-uuid",
      "agenda_id": "agenda-uuid",
      "session_id": "S1",
      "title": "Session Title",
      "key_question": "What is the key question?",
      "learning_objectives": ["Objective 1"],
      "suggested_format": "Panel Discussion",
      "duration_minutes": 40,
      "time_slot": "09:00 - 09:40",
      "source_topic_ids": ["topic_id_1"]
    }
  ]
}
No markdown wrapping, just the raw JSON object.
`
    const prompt = `Design an agenda for ${period} based on these topics: ${JSON.stringify(topics)}`

    const response = await this.ai.models.generateContent({
      model: "gemini-2.5-pro",
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
      contents: prompt,
    })

    try {
      const text = response.text || "{}"
      return JSON.parse(text)
    } catch (e) {
      console.error("Failed to parse Gemini response", e)
      return { agenda: null, sessions: [] }
    }
  }

  // We can add speaker-recommender similarly...
  // For now, returning mock-like data that is AI generated if needed.
}

export const agentClient = new GeminiAgentClient()
