"use client"

import { useState, useCallback, useEffect, useMemo, useRef } from "react"
import Link from "next/link"
import {
  createInitialState,
  selectProfile,
  advanceTurn,
  openDeposit,
  closeDeposit,
  takeLoan,
  investInOpportunity,
  resolveEvent,
  type GameState,
  type ProfileType,
} from "@/lib/game-engine"
import { loadGameState, saveGameState } from "@/lib/backend-api"
import { ProfileSelection } from "@/components/profile-selection"
import { GameDashboard } from "@/components/game-dashboard"
import { BankModal } from "@/components/bank-modal"
import { StatsModal } from "@/components/stats-modal"
import { GameSummary } from "@/components/game-summary"
import { MonthSummaryModal } from "@/components/month-summary-modal"
import { EventDecisionModal } from "@/components/event-decision-modal"

export default function Home() {
  const [gameState, setGameState] = useState<GameState>(createInitialState)
  const [bankOpen, setBankOpen] = useState(false)
  const [statsOpen, setStatsOpen] = useState(false)
  const [summaryOpen, setSummaryOpen] = useState(false)
  const [summaryMonth, setSummaryMonth] = useState<number | null>(null)
  const [eventOpen, setEventOpen] = useState(false)
  const [backendLoaded, setBackendLoaded] = useState(false)
  const [isLoadingBackend, setIsLoadingBackend] = useState(true)
  const previousTurn = useRef<number>(0)
  const initialLoad = useRef(true)

  useEffect(() => {
    async function loadState() {
      const loadedState = await loadGameState()
      if (loadedState) {
        setGameState(loadedState)
      }
      setBackendLoaded(true)
      setIsLoadingBackend(false)
    }

    void loadState()
  }, [])

  useEffect(() => {
    if (!backendLoaded) {
      return
    }

    if (initialLoad.current) {
      initialLoad.current = false
      return
    }

    void saveGameState(gameState)
  }, [backendLoaded, gameState])

  const handleSelectProfile = useCallback((profileType: ProfileType) => {
    setGameState((prev) => selectProfile(prev, profileType))
  }, [])

  const handleNextTurn = useCallback(() => {
    setGameState((prev) => advanceTurn(prev))
  }, [])

  const handleOpenDeposit = useCallback((amount: number) => {
    setGameState((prev) => openDeposit(prev, amount))
  }, [])

  const handleCloseDeposit = useCallback((depositId: string) => {
    setGameState((prev) => closeDeposit(prev, depositId))
  }, [])

  const handleTakeLoan = useCallback((principal: number) => {
    setGameState((prev) => takeLoan(prev, principal))
  }, [])

  const handleInvest = useCallback((opportunityId: string) => {
    setGameState((prev) => investInOpportunity(prev, opportunityId))
  }, [])

  const handleRestart = useCallback(() => {
    setGameState(createInitialState())
    setSummaryOpen(false)
    setSummaryMonth(null)
    previousTurn.current = 0
  }, [])

  useEffect(() => {
    if (gameState.phase === "profile-select") {
      previousTurn.current = gameState.turn
      return
    }

    if (gameState.turn > previousTurn.current) {
      setSummaryMonth(gameState.turn)
      setSummaryOpen(true)
    }

    previousTurn.current = gameState.turn
  }, [gameState.turn, gameState.phase])

  const summaryEvents = summaryMonth
    ? gameState.events.filter((event) => event.turn === summaryMonth)
    : []

  const pendingEvent = useMemo(
    () =>
      gameState.events.find(
        (event) => event.turn === gameState.turn && event.decisionOptions && !event.resolved,
      ) ?? null,
    [gameState.events, gameState.turn],
  )

  useEffect(() => {
    if (!summaryOpen && pendingEvent) {
      setEventOpen(true)
    }
  }, [pendingEvent, summaryOpen])

  if (isLoadingBackend) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-emerald-50 text-slate-900">
        <div className="rounded-3xl border border-slate-200 bg-white/90 px-8 py-6 text-center shadow-md">
          <p className="text-lg font-semibold">Loading game state from backend...</p>
          <p className="mt-2 text-sm text-slate-600">Please wait a moment while the backend initializes.</p>
        </div>
      </div>
    )
  }

  // Profile selection screen
  if (gameState.phase === "profile-select") {
    return <ProfileSelection onSelect={handleSelectProfile} />
  }

  const pageContent =
    gameState.phase === "summary" ? (
      <GameSummary state={gameState} onRestart={handleRestart} />
    ) : (
      <GameDashboard
        state={gameState}
        onNextTurn={handleNextTurn}
        onOpenBank={() => setBankOpen(true)}
        onViewStats={() => setStatsOpen(true)}
        onRestart={handleRestart}
        onInvest={handleInvest}
      />
    )

  return (
    <>
      <div className="absolute right-4 top-4 z-20">
        <Link
          href="/admin"
          className="rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-100"
        >
          Admin panel
        </Link>
      </div>
      {pageContent}
      <BankModal
        open={bankOpen}
        onOpenChange={setBankOpen}
        state={gameState}
        onOpenDeposit={handleOpenDeposit}
        onCloseDeposit={handleCloseDeposit}
        onTakeLoan={handleTakeLoan}
      />
      <StatsModal
        open={statsOpen}
        onOpenChange={setStatsOpen}
        state={gameState}
      />
      <MonthSummaryModal
        open={summaryOpen}
        onOpenChange={(open) => {
          setSummaryOpen(open)
          if (!open) {
            setSummaryMonth(null)
          }
        }}
        month={summaryMonth}
        events={summaryEvents}
      />
      <EventDecisionModal
        open={eventOpen}
        onOpenChange={setEventOpen}
        event={pendingEvent}
        onChoose={(choiceId) => {
          if (!pendingEvent) return
          setGameState((prev) => resolveEvent(prev, pendingEvent.id, choiceId))
          setEventOpen(false)
        }}
      />
    </>
  )
}
