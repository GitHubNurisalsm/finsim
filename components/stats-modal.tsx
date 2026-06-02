"use client"

import { fmt, type GameState } from "@/lib/game-engine"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { TrendingUp, TrendingDown, Wallet, PiggyBank, CreditCard } from "lucide-react"

interface StatsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  state: GameState
}

export function StatsModal({ open, onOpenChange, state }: StatsModalProps) {
  const totalDeposits = state.deposits.reduce((sum, d) => sum + d.amount, 0)
  const totalDebt = state.loans.reduce((sum, l) => sum + l.remaining, 0)
  const netWorth = state.balance + totalDeposits - totalDebt
  const savingsRate =
    state.totalIncome > 0
      ? (((state.totalIncome - state.totalExpenses) / state.totalIncome) * 100).toFixed(1)
      : "0.0"

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Financial Statistics</DialogTitle>
          <DialogDescription>
            Month {state.turn} of {state.maxTurns} - Overview of your finances
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3">
          <StatRow
            icon={<Wallet className="h-4 w-4 text-foreground" />}
            label="Current Balance"
            value={`$${fmt(state.balance)}`}
            valueClass={state.balance >= 0 ? "text-foreground" : "text-destructive"}
          />
          <StatRow
            icon={<PiggyBank className="h-4 w-4 text-primary" />}
            label="Total in Deposits"
            value={`$${fmt(totalDeposits)}`}
            valueClass="text-primary"
          />
          <StatRow
            icon={<CreditCard className="h-4 w-4 text-destructive" />}
            label="Total Debt"
            value={`$${fmt(totalDebt)}`}
            valueClass={totalDebt > 0 ? "text-destructive" : "text-muted-foreground"}
          />

          <div className="my-2 border-t border-border" />

          <StatRow
            icon={<TrendingUp className="h-4 w-4 text-primary" />}
            label="Total Income"
            value={`$${fmt(state.totalIncome)}`}
            valueClass="text-primary"
          />
          <StatRow
            icon={<TrendingDown className="h-4 w-4 text-destructive" />}
            label="Total Expenses"
            value={`$${fmt(state.totalExpenses)}`}
            valueClass="text-destructive"
          />

          <div className="my-2 border-t border-border" />

          <StatRow
            icon={<Wallet className="h-4 w-4 text-foreground" />}
            label="Net Worth"
            value={`$${fmt(netWorth)}`}
            valueClass={netWorth >= 0 ? "text-primary" : "text-destructive"}
            bold
          />
          <StatRow
            icon={<TrendingUp className="h-4 w-4 text-primary" />}
            label="Savings Rate"
            value={`${savingsRate}%`}
            valueClass="text-foreground"
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}

function StatRow({
  icon,
  label,
  value,
  valueClass = "text-foreground",
  bold = false,
}: {
  icon: React.ReactNode
  label: string
  value: string
  valueClass?: string
  bold?: boolean
}) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-secondary/50 px-3 py-2.5">
      <span className="flex items-center gap-2 text-sm text-muted-foreground">
        {icon}
        {label}
      </span>
      <span className={`text-sm tabular-nums ${valueClass} ${bold ? "font-bold text-base" : "font-semibold"}`}>
        {value}
      </span>
    </div>
  )
}
