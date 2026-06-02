"use client"

import { calculateScore, fmt, type GameState } from "@/lib/game-engine"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Trophy, RotateCcw, TrendingUp, TrendingDown, Minus } from "lucide-react"

interface GameSummaryProps {
  state: GameState
  onRestart: () => void
}

export function GameSummary({ state, onRestart }: GameSummaryProps) {
  const { score, grade, breakdown } = calculateScore(state)

  const gradeColor =
    score >= 80
      ? "text-primary"
      : score >= 60
        ? "text-chart-5"
        : score >= 40
          ? "text-chart-3"
          : "text-destructive"

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div className="mx-auto w-full max-w-lg space-y-6">
        {/* Score Card */}
        <Card className="overflow-hidden">
          <div className="bg-primary/5 px-6 py-8 text-center">
            <Trophy className="mx-auto mb-3 h-10 w-10 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">Game Over!</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Your 12-month financial journey as a {state.profile?.label} is complete.
            </p>
          </div>
          <CardContent className="space-y-6 pt-6">
            {/* Score display */}
            <div className="text-center">
              <p className="text-sm font-medium text-muted-foreground">Financial Wisdom Score</p>
              <p className={`mt-1 text-5xl font-bold tabular-nums ${gradeColor}`}>{score}</p>
              <p className={`mt-2 text-lg font-semibold ${gradeColor}`}>{grade}</p>
            </div>

            <Progress value={score} className="h-3" />

            {/* Breakdown */}
            <div className="space-y-2">
              {breakdown.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-lg bg-secondary/50 px-3 py-2.5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      {item.points > 0 ? (
                        <TrendingUp className="h-3.5 w-3.5 shrink-0 text-primary" />
                      ) : item.points < 0 ? (
                        <TrendingDown className="h-3.5 w-3.5 shrink-0 text-destructive" />
                      ) : (
                        <Minus className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                      )}
                      <span className="text-sm font-medium text-foreground">{item.label}</span>
                    </div>
                    <p className="mt-0.5 pl-5.5 text-xs text-muted-foreground">{item.description}</p>
                  </div>
                  <span
                    className={`shrink-0 text-sm font-bold tabular-nums ${
                      item.points > 0 ? "text-primary" : item.points < 0 ? "text-destructive" : "text-muted-foreground"
                    }`}
                  >
                    {item.points > 0 ? "+" : ""}
                    {item.points}
                  </span>
                </div>
              ))}
            </div>

            {/* Final stats summary */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-primary/5 p-3 text-center">
                <p className="text-xs text-muted-foreground">Total Income</p>
                <p className="text-lg font-bold text-primary">${fmt(state.totalIncome)}</p>
              </div>
              <div className="rounded-lg bg-destructive/5 p-3 text-center">
                <p className="text-xs text-muted-foreground">Total Expenses</p>
                <p className="text-lg font-bold text-destructive">${fmt(state.totalExpenses)}</p>
              </div>
            </div>

            <Button size="lg" className="w-full gap-2" onClick={onRestart}>
              <RotateCcw className="h-4 w-4" />
              Play Again
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
