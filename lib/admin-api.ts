const BACKEND_BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:8080"

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const message = await response.text()
    throw new Error(`Backend error: ${response.status} ${response.statusText} - ${message}`)
  }
  return response.json()
}

export type UserRole = "ADMIN" | "METHODIST"

export type UserAccount = {
  id: string
  name: string
  email: string
  role: UserRole
  active: boolean
}

export type Scenario = {
  id: string
  title: string
  description: string
  difficulty: string
}

export type EconomicParameters = {
  bankInterestRate: number
  loanRate: number
  monthlyIncomeFactor: number
  eventFrequency: number
}

export type BankStatus = {
  connected: boolean
  provider: string
  version: string
}

export type AdminState = {
  users: UserAccount[]
  scenarios: Scenario[]
  economicParameters: EconomicParameters
}

export async function loadAdminState(): Promise<AdminState> {
  const response = await fetch(`${BACKEND_BASE_URL}/api/admin/state`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
  })
  return handleResponse<AdminState>(response)
}

export async function saveAdminState(state: AdminState): Promise<AdminState> {
  const response = await fetch(`${BACKEND_BASE_URL}/api/admin/state`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(state),
  })
  return handleResponse<AdminState>(response)
}

export async function loadBankStatus(): Promise<BankStatus> {
  const response = await fetch(`${BACKEND_BASE_URL}/api/admin/bank/status`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
  })
  return handleResponse<BankStatus>(response)
}
