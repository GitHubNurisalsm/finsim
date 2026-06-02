import { type GameState } from "@/lib/game-engine"

const BACKEND_BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:8080"

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const message = await response.text()
    throw new Error(`Backend error: ${response.status} ${response.statusText} - ${message}`)
  }
  return response.json()
}

export async function loadGameState(): Promise<GameState | null> {
  try {
    const response = await fetch(`${BACKEND_BASE_URL}/api/game/state`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    })
    return await handleResponse<GameState>(response)
  } catch (error) {
    console.error("Failed to load game state from backend:", error)
    return null
  }
}

export async function saveGameState(state: GameState): Promise<void> {
  try {
    const response = await fetch(`${BACKEND_BASE_URL}/api/game/save`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state),
    })
    await handleResponse<GameState>(response)
  } catch (error) {
    console.error("Failed to save game state to backend:", error)
  }
}
