"use client"

import { useState } from "react"
import { fmt, type GameState } from "@/lib/game-engine"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PiggyBank, CreditCard, ArrowUpRight, Trash2, Info } from "lucide-react"

interface BankModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  state: GameState
  onOpenDeposit: (amount: number) => void
  onCloseDeposit: (depositId: string) => void
  onTakeLoan: (amount: number) => void
}

export function BankModal({
  open,
  onOpenChange,
  state,
  onOpenDeposit,
  onCloseDeposit,
  onTakeLoan,
}: BankModalProps) {
  const [depositAmount, setDepositAmount] = useState("")
  const [loanAmount, setLoanAmount] = useState("")

  const handleDeposit = () => {
    const amount = parseInt(depositAmount, 10)
    if (amount > 0 && amount <= state.balance) {
      onOpenDeposit(amount)
      setDepositAmount("")
    }
  }

  const handleLoan = () => {
    const amount = parseInt(loanAmount, 10)
    if (amount > 0) {
      onTakeLoan(amount)
      setLoanAmount("")
    }
  }

  const totalDeposits = state.deposits.reduce((sum, d) => sum + d.amount, 0)
  const totalDebt = state.loans.reduce((sum, l) => sum + l.remaining, 0)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span>Bank</span>
          </DialogTitle>
          <DialogDescription>
            Open savings deposits to earn interest or take loans for instant cash.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="deposits" className="w-full">
          <TabsList className="w-full">
            <TabsTrigger value="deposits" className="flex-1 gap-1.5">
              <PiggyBank className="h-4 w-4" />
              Deposits
            </TabsTrigger>
            <TabsTrigger value="loans" className="flex-1 gap-1.5">
              <CreditCard className="h-4 w-4" />
              Loans
            </TabsTrigger>
          </TabsList>

          {/* Deposits Tab */}
          <TabsContent value="deposits" className="space-y-4">
            <Card className="border-0 bg-primary/5">
              <CardContent className="flex items-start gap-3 py-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Deposits earn <span className="font-semibold text-primary">5% annual interest</span> (~0.4% per month), compounded monthly. You can withdraw anytime.
                </p>
              </CardContent>
            </Card>

            <div className="space-y-2">
              <Label htmlFor="deposit-amount">Deposit Amount</Label>
              <div className="flex gap-2">
                <Input
                  id="deposit-amount"
                  type="number"
                  placeholder="Enter amount..."
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  min={1}
                  max={state.balance}
                />
                <Button
                  onClick={handleDeposit}
                  disabled={
                    !depositAmount ||
                    parseInt(depositAmount) <= 0 ||
                    parseInt(depositAmount) > state.balance
                  }
                  className="shrink-0 gap-1"
                >
                  <ArrowUpRight className="h-4 w-4" />
                  Deposit
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Available: ${fmt(state.balance)}
              </p>
            </div>

            {/* Existing deposits */}
            {state.deposits.length > 0 && (
              <div className="space-y-2">
                <Label>Your Deposits (${fmt(totalDeposits)} total)</Label>
                {state.deposits.map((deposit) => (
                  <div
                    key={deposit.id}
                    className="flex items-center justify-between rounded-lg bg-secondary px-3 py-2.5"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        ${fmt(deposit.amount)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Opened month {deposit.openedAt} - {(deposit.interestRate * 100).toFixed(0)}% APR
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onCloseDeposit(deposit.id)}
                      className="gap-1 text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Withdraw
                    </Button>
                  </div>
                ))}
              </div>
            )}

            {state.deposits.length === 0 && (
              <p className="py-4 text-center text-sm text-muted-foreground">
                No active deposits. Open one to start earning interest!
              </p>
            )}
          </TabsContent>

          {/* Loans Tab */}
          <TabsContent value="loans" className="space-y-4">
            <Card className="border-0 bg-destructive/5">
              <CardContent className="flex items-start gap-3 py-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Loans charge <span className="font-semibold text-destructive">12% annual interest</span>. Repayments are automatically deducted monthly. Use wisely!
                </p>
              </CardContent>
            </Card>

            <div className="space-y-2">
              <Label htmlFor="loan-amount">Loan Amount</Label>
              <div className="flex gap-2">
                <Input
                  id="loan-amount"
                  type="number"
                  placeholder="Enter amount..."
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(e.target.value)}
                  min={1}
                />
                <Button
                  onClick={handleLoan}
                  disabled={!loanAmount || parseInt(loanAmount) <= 0}
                  variant="destructive"
                  className="shrink-0 gap-1"
                >
                  <CreditCard className="h-4 w-4" />
                  Borrow
                </Button>
              </div>
            </div>

            {/* Existing loans */}
            {state.loans.length > 0 && (
              <div className="space-y-2">
                <Label>Active Loans (${fmt(totalDebt)} remaining)</Label>
                {state.loans.map((loan) => (
                  <div
                    key={loan.id}
                    className="rounded-lg bg-secondary px-3 py-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground">
                        ${fmt(loan.remaining)} remaining
                      </p>
                      <span className="text-xs font-medium text-destructive">
                        -${fmt(loan.monthlyPayment)}/mo
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Borrowed ${fmt(loan.principal)} at month {loan.takenAt} - {(loan.interestRate * 100).toFixed(0)}% APR
                    </p>
                  </div>
                ))}
              </div>
            )}

            {state.loans.length === 0 && (
              <p className="py-4 text-center text-sm text-muted-foreground">
                No active loans. Borrow only when necessary!
              </p>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
