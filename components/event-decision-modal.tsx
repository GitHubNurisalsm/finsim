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
import { AlertTriangle, DollarSign } from "lucide-react"

interface EventDecisionModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  event: GameEvent | null
  onChoose: (choiceId: string) => void
}

export function EventDecisionModal({ open, onOpenChange, event, onChoose }: EventDecisionModalProps) {
  if (!event) return null

  const primaryChoice = event.decisionOptions?.[0]
  const secondaryChoice = event.decisionOptions?.[1]
  const impact = primaryChoice ? primaryChoice.impact : event.amount

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="items-center gap-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-100 text-rose-700">
            <AlertTriangle className="h-8 w-8" />
          </div>
          <div>
            <DialogTitle className="text-center">{event.title}</DialogTitle>
            <DialogDescription>{event.description}</DialogDescription>
          </div>
        </DialogHeader>

        <div className="mt-6 space-y-4">
          <div className="rounded-3xl bg-slate-100 p-4 text-center">
            <p className="text-sm text-slate-500">Financial Impact</p>
            <p className={`mt-2 text-xl font-semibold ${impact >= 0 ? "text-emerald-700" : "text-destructive"}`}>
              {impact >= 0 ? "+" : "-"}${fmt(Math.abs(impact))}
            </p>
          </div>

          <div className="space-y-3">
            {primaryChoice && (
              <Button size="lg" className="w-full" onClick={() => onChoose(primaryChoice.id)}>
                {primaryChoice.label}
              </Button>
            )}
            {secondaryChoice && (
              <Button
                variant="outline"
                size="lg"
                className="w-full"
                onClick={() => onChoose(secondaryChoice.id)}
              >
                {secondaryChoice.label}
              </Button>
            )}
          </div>
        </div>

        <DialogFooter className="mt-6">
          <Button variant="ghost" className="w-full" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
