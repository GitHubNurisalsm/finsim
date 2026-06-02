"use client"

import { fmt, type GameEvent } from "@/lib/game-engine"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface EventFeedProps {
  events: GameEvent[]
  currentTurn: number
}

export function EventFeed({ events, currentTurn }: EventFeedProps) {
  if (events.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Event Feed</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            No events yet. Click &quot;Next Month&quot; to start your financial journey!
          </p>
        </CardContent>
      </Card>
    )
  }

  // Group events by turn
  const grouped = events.reduce<Record<number, GameEvent[]>>((acc, event) => {
    if (!acc[event.turn]) acc[event.turn] = []
    acc[event.turn].push(event)
    return acc
  }, {})

  const sortedTurns = Object.keys(grouped)
    .map(Number)
    .sort((a, b) => b - a)
  // Show only the current month in the Event Feed. If currentTurn has no events,
  // fall back to the most recent month available.
  const displayedTurns = grouped[currentTurn]
    ? [currentTurn]
    : sortedTurns.length
    ? [sortedTurns[0]]
    : []

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Event Feed</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 max-h-[32rem] overflow-y-auto pr-2">
        {displayedTurns.map((turn) => (
          <div key={turn}>
            <div className="mb-2 flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Month {turn}
              </span>
              {turn === currentTurn && (
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                  Current
                </span>
              )}
            </div>
            <div className="space-y-2">
              {grouped[turn].map((event) => (
                <EventRow key={event.id} event={event} />
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function EventRow({ event }: { event: GameEvent }) {
  const iconMap = {
    income: <TrendingUp className="h-4 w-4 text-primary" />,
    expense: <TrendingDown className="h-4 w-4 text-destructive" />,
    neutral: <Minus className="h-4 w-4 text-muted-foreground" />,
  }

  const amountColor = {
    income: "text-primary",
    expense: "text-destructive",
    neutral: "text-muted-foreground",
  }

  return (
    <div className="flex items-center gap-3 rounded-lg bg-secondary/50 px-3 py-2.5">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-card">
        {iconMap[event.category]}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">{event.title}</p>
        <p className="truncate text-xs text-muted-foreground">{event.description}</p>
      </div>
      <span className={`shrink-0 text-sm font-semibold tabular-nums ${amountColor[event.category]}`}>
        {event.amount > 0 ? "+" : ""}
        {event.amount !== 0 ? `$${fmt(Math.abs(event.amount))}` : "-"}
      </span>
    </div>
  )
}
