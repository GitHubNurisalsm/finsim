"use client"

import { type GameEvent, fmt } from "@/lib/game-engine"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { CheckCircle2, DollarSign, ArrowRight } from "lucide-react"

interface MonthSummaryModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  month: number | null
  events: GameEvent[]
}

const standardEventTitles = new Set([
  "Monthly Salary",
  "Rent Payment",
  "Food & Groceries",
  "Deposit Interest",
  "Loan Payment",
])

export function MonthSummaryModal({ open, onOpenChange, month, events }: MonthSummaryModalProps) {
  const totalIncome = events.filter((event) => event.amount > 0).reduce((sum, event) => sum + event.amount, 0)
  const totalExpenses = events.filter((event) => event.amount < 0).reduce((sum, event) => sum + Math.abs(event.amount), 0)
  const netChange = totalIncome - totalExpenses
  const featuredEvent = events.find((event) => !standardEventTitles.has(event.title))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="items-center gap-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <DollarSign className="h-8 w-8" />
          </div>
          <div>
            <DialogTitle className="text-center">Month {month ?? "—"} Complete!</DialogTitle>
            <DialogDescription>
              Here's your monthly financial summary.
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="mt-6 space-y-4">
          <div className="rounded-3xl bg-slate-100 p-4">
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span>Total Income</span>
              <span className="font-semibold text-emerald-700">+${fmt(totalIncome)}</span>
            </div>
          </div>
          <div className="rounded-3xl bg-slate-100 p-4">
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span>Total Expenses</span>
              <span className="font-semibold text-destructive">-${fmt(totalExpenses)}</span>
            </div>
          </div>
          <div className="rounded-3xl bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between text-sm uppercase tracking-[0.2em] text-slate-500">
              <span>Net Change</span>
              <span className={`font-semibold ${netChange >= 0 ? "text-emerald-700" : "text-destructive"}`}>
                {netChange >= 0 ? "+" : "-"}${fmt(Math.abs(netChange))}
              </span>
            </div>
          </div>

          {featuredEvent && (
            <div className="rounded-3xl bg-emerald-50 p-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 text-emerald-700" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900">{featuredEvent.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{featuredEvent.description}</p>
                  <p className="mt-3 rounded-full bg-white px-3 py-2 text-sm font-semibold text-emerald-700">
                    Financial Impact: {featuredEvent.amount >= 0 ? "+" : "-"}${fmt(Math.abs(featuredEvent.amount))}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="mt-6">
          <Button size="lg" className="w-full gap-2" onClick={() => onOpenChange(false)}>
            Continue
            <ArrowRight className="h-4 w-4" />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
