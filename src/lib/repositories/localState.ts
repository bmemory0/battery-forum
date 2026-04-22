import fs from "fs/promises"
import path from "path"

const isVercel = process.env.VERCEL === "1"
const BASE_DIR = isVercel 
  ? path.join("/tmp", ".claude", "state")
  : path.join(process.cwd(), ".claude", "state")

export async function ensureDirectoryExists(dirPath: string) {
  try {
    await fs.mkdir(dirPath, { recursive: true })
  } catch (error) {
    // Ignore error if directory already exists
  }
}

export async function readJsonFile<T>(filePath: string, defaultValue: T): Promise<T> {
  try {
    const data = await fs.readFile(filePath, "utf-8")
    return JSON.parse(data) as T
  } catch (error) {
    return defaultValue
  }
}

export async function writeJsonFile<T>(filePath: string, data: T): Promise<void> {
  await ensureDirectoryExists(path.dirname(filePath))
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8")
}

export const LocalState = {
  getCycleDir: (period: string) => path.join(BASE_DIR, "quarterly", period),
  getTopicsPath: (period: string) => path.join(LocalState.getCycleDir(period), "01_topics.json"),
  getAgendaPath: (period: string) => path.join(LocalState.getCycleDir(period), "02_agenda.json"),
  getSpeakersPath: (period: string) => path.join(LocalState.getCycleDir(period), "03_speakers.json"),
  getMetricsPath: () => path.join(BASE_DIR, "metrics.json"),
  getSpeakerDbPath: () => path.join(BASE_DIR, "speaker_database.json"),
}
