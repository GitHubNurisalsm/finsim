"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  loadAdminState,
  loadBankStatus,
  saveAdminState,
  type AdminState,
  type UserAccount,
  type Scenario,
} from "@/lib/admin-api"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const ROLE_OPTIONS = [
  { value: "ADMIN", label: "Administrator" },
  { value: "METHODIST", label: "Methodologist" },
] as const

const TABS = ["Users", "Content", "Economy", "Bank API"] as const

type TabName = (typeof TABS)[number]

const emptyUser = (): UserAccount => ({
  id: crypto.randomUUID(),
  name: "",
  email: "",
  role: "METHODIST",
  active: true,
})

const emptyScenario = (): Scenario => ({
  id: crypto.randomUUID(),
  title: "",
  description: "",
  difficulty: "Medium",
})

export default function AdminPage() {
  const [adminState, setAdminState] = useState<AdminState | null>(null)
  const [bankStatus, setBankStatus] = useState<{ connected: boolean; provider: string; version: string } | null>(null)
  const [selectedTab, setSelectedTab] = useState<TabName>("Users")
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      try {
        const state = await loadAdminState()
        setAdminState(state)
      } catch (err) {
        console.error(err)
        setError("Failed to load admin data from backend.")
      }
    }

    void load()
  }, [])

  useEffect(() => {
    async function loadStatus() {
      try {
        const status = await loadBankStatus()
        setBankStatus(status)
      } catch (err) {
        console.error(err)
        setBankStatus({ connected: false, provider: "Simulated Bank API", version: "unknown" })
      }
    }

    void loadStatus()
  }, [])

  const handleUpdateUser = (id: string, patch: Partial<UserAccount>) => {
    if (!adminState) return
    setAdminState({
      ...adminState,
      users: adminState.users.map((user) => (user.id === id ? { ...user, ...patch } : user)),
    })
  }

  const handleRemoveUser = (id: string) => {
    if (!adminState) return
    setAdminState({
      ...adminState,
      users: adminState.users.filter((user) => user.id !== id),
    })
  }

  const handleCreateUser = () => {
    if (!adminState) return
    setAdminState({
      ...adminState,
      users: [emptyUser(), ...adminState.users],
    })
  }

  const handleUpdateScenario = (id: string, patch: Partial<typeof emptyScenario>) => {
    if (!adminState) return
    setAdminState({
      ...adminState,
      scenarios: adminState.scenarios.map((scenario) =>
        scenario.id === id ? { ...scenario, ...patch } : scenario,
      ),
    })
  }

  const handleRemoveScenario = (id: string) => {
    if (!adminState) return
    setAdminState({
      ...adminState,
      scenarios: adminState.scenarios.filter((scenario) => scenario.id !== id),
    })
  }

  const handleCreateScenario = () => {
    if (!adminState) return
    setAdminState({
      ...adminState,
      scenarios: [emptyScenario(), ...adminState.scenarios],
    })
  }

  const handleEconomicChange = (
    key: keyof AdminState["economicParameters"],
    value: string,
  ) => {
    if (!adminState) return
    setAdminState({
      ...adminState,
      economicParameters: {
        ...adminState.economicParameters,
        [key]: Number(value),
      },
    })
  }

  const handleSave = async () => {
    if (!adminState) return
    setIsSaving(true)
    setError(null)
    try {
      const saved = await saveAdminState(adminState)
      setAdminState(saved)
    } catch (err) {
      console.error(err)
      setError("Failed to save admin data.")
    } finally {
      setIsSaving(false)
    }
  }

  const isLoaded = Boolean(adminState)

  const summary = useMemo(() => {
    if (!adminState) return { users: 0, scenarios: 0 }
    return { users: adminState.users.length, scenarios: adminState.scenarios.length }
  }, [adminState])

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-4 rounded-3xl border border-slate-200/80 bg-white/90 px-6 py-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-emerald-700">Administration</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              FinSim Admin Panel
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
              Управляйте учетными записями, сценариями и экономическими параметрами в одном месте.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/" className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
              Back to game
            </Link>
            <Button variant="secondary" onClick={handleSave} disabled={!isLoaded || isSaving}>
              {isSaving ? "Saving..." : "Save changes"}
            </Button>
          </div>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <Card className="rounded-3xl border border-slate-200/80 bg-white/95 shadow-sm">
            <CardHeader>
              <CardTitle>Users</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">Accounts under management and their current access role.</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">{summary.users}</p>
            </CardContent>
          </Card>
          <Card className="rounded-3xl border border-slate-200/80 bg-white/95 shadow-sm">
            <CardHeader>
              <CardTitle>Scenarios</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">Игровые сценарии и экономические настройки.</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">{summary.scenarios}</p>
            </CardContent>
          </Card>
          <Card className="rounded-3xl border border-slate-200/80 bg-white/95 shadow-sm">
            <CardHeader>
              <CardTitle>Bank API</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">Статус имитируемого банковского интерфейса.</p>
              <p className="mt-3 text-3xl font-semibold text-slate-900">
                {bankStatus?.connected ? "Online" : "Offline"}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setSelectedTab(tab)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                selectedTab === tab
                  ? "bg-emerald-700 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {error ? (
          <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        {selectedTab === "Users" && (
          <section className="space-y-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">User Accounts</h2>
                <p className="mt-1 text-sm text-slate-600">Добавьте или отредактируйте роли для администратора и методиста.</p>
              </div>
              <Button onClick={handleCreateUser} variant="outline">Add new user</Button>
            </div>

            <Card className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white/95 shadow-sm">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {adminState?.users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <Input
                          value={user.name}
                          onChange={(event) => handleUpdateUser(user.id, { name: event.target.value })}
                          placeholder="Name"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          value={user.email}
                          onChange={(event) => handleUpdateUser(user.id, { email: event.target.value })}
                          placeholder="Email"
                          type="email"
                        />
                      </TableCell>
                      <TableCell>
                        <select
                          value={user.role}
                          onChange={(event) => handleUpdateUser(user.id, { role: event.target.value as "ADMIN" | "METHODIST" })}
                          className="w-full rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-emerald-200"
                        >
                          {ROLE_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </TableCell>
                      <TableCell>
                        <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                          <input
                            type="checkbox"
                            checked={user.active}
                            onChange={(event) => handleUpdateUser(user.id, { active: event.target.checked })}
                            className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                          />
                          {user.active ? "Active" : "Inactive"}
                        </label>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="destructive" size="sm" onClick={() => handleRemoveUser(user.id)}>
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </section>
        )}

        {selectedTab === "Content" && (
          <section className="space-y-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Game Scenarios</h2>
                <p className="mt-1 text-sm text-slate-600">Управляйте игровыми сценариями и их трудностью.</p>
              </div>
              <Button onClick={handleCreateScenario} variant="outline">Add scenario</Button>
            </div>

            <div className="grid gap-4">
              {adminState?.scenarios.map((scenario) => (
                <Card key={scenario.id} className="rounded-3xl border border-slate-200/80 bg-white/95 shadow-sm">
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
                      <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">Title</label>
                        <Input
                          value={scenario.title}
                          onChange={(event) => handleUpdateScenario(scenario.id, { title: event.target.value })}
                          placeholder="Scenario title"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-sm font-medium text-slate-700">Difficulty</label>
                        <Input
                          value={scenario.difficulty}
                          onChange={(event) => handleUpdateScenario(scenario.id, { difficulty: event.target.value })}
                          placeholder="Difficulty"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-medium text-slate-700">Description</label>
                      <textarea
                        value={scenario.description}
                        onChange={(event) => handleUpdateScenario(scenario.id, { description: event.target.value })}
                        className="min-h-[96px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-emerald-200"
                        placeholder="Describe the scenario for game content managers"
                      />
                    </div>
                    <div className="flex justify-end">
                      <Button variant="destructive" size="sm" onClick={() => handleRemoveScenario(scenario.id)}>
                        Remove scenario
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {selectedTab === "Economy" && (
          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Economic Parameters</h2>
              <p className="mt-1 text-sm text-slate-600">Настройте базовые финансовые коэффициенты для симуляции.</p>
            </div>

            <Card className="rounded-3xl border border-slate-200/80 bg-white/95 shadow-sm">
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Bank interest rate (%)</label>
                  <Input
                    type="number"
                    value={adminState?.economicParameters.bankInterestRate ?? 0}
                    onChange={(event) => handleEconomicChange("bankInterestRate", event.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Loan rate (%)</label>
                  <Input
                    type="number"
                    value={adminState?.economicParameters.loanRate ?? 0}
                    onChange={(event) => handleEconomicChange("loanRate", event.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Monthly income factor</label>
                  <Input
                    type="number"
                    value={adminState?.economicParameters.monthlyIncomeFactor ?? 1}
                    step="0.1"
                    onChange={(event) => handleEconomicChange("monthlyIncomeFactor", event.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Event frequency (%)</label>
                  <Input
                    type="number"
                    value={adminState?.economicParameters.eventFrequency ?? 0}
                    onChange={(event) => handleEconomicChange("eventFrequency", event.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          </section>
        )}

        {selectedTab === "Bank API" && (
          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Bank API</h2>
              <p className="mt-1 text-sm text-slate-600">Статус имитации внешнего банковского интерфейса.</p>
            </div>

            <Card className="rounded-3xl border border-slate-200/80 bg-white/95 shadow-sm">
              <CardContent className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
                <div>
                  <div className="text-sm text-slate-500">Provider</div>
                  <div className="mt-1 text-lg font-semibold text-slate-900">{bankStatus?.provider ?? "Simulated Bank API"}</div>
                </div>
                <div className="text-sm text-slate-500">Version</div>
                <div className="text-lg font-semibold text-slate-900">{bankStatus?.version ?? "unknown"}</div>
                <div className="text-sm text-slate-500">Connection</div>
                <div className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ${
                  bankStatus?.connected ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"
                }`}>{bankStatus?.connected ? "Connected" : "Disconnected"}</div>
              </CardContent>
            </Card>
          </section>
        )}
      </div>
    </div>
  )
}
