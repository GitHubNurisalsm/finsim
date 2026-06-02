"use client"

import { useEffect, useMemo, useState } from "react"
import { fmt, INVESTMENT_OPPORTUNITIES, type GameState } from "@/lib/game-engine"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  LayoutDashboard,
  Wallet,
  CreditCard,
  ChartLine,
  Clock3,
  Settings,
  ArrowRight,
  PieChart,
  TrendingUp,
  TrendingDown,
  Bell,
  ShieldCheck,
  Sparkles,
} from "lucide-react"
import { EventFeed } from "@/components/event-feed"

const navItems: Array<{ id: View; Icon: typeof LayoutDashboard }> = [
  { id: "dashboard", Icon: LayoutDashboard },
  { id: "budgeting", Icon: PieChart },
  { id: "investments", Icon: ChartLine },
  { id: "history", Icon: Clock3 },
  { id: "settings", Icon: Settings },
]

type View = "dashboard" | "budgeting" | "investments" | "history" | "settings"

type BudgetCategory = {
  label: string
  value: number
  max: number
  color: string
}

interface GameDashboardProps {
  state: GameState
  onNextTurn: () => void
  onOpenBank: () => void
  onViewStats: () => void
  onRestart: () => void
  onInvest: (opportunityId: string) => void
}

export function GameDashboard({ state, onNextTurn, onOpenBank, onViewStats, onRestart, onInvest }: GameDashboardProps) {
  const [activeView, setActiveView] = useState<View>("dashboard")
  const [activeGrowthChart, setActiveGrowthChart] = useState<"balance" | "income">("balance")
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [budgetAlertsEnabled, setBudgetAlertsEnabled] = useState(true)
  const [language, setLanguage] = useState<"en" | "ru" | "kg">("en")
  const [currency, setCurrency] = useState<"USD" | "EUR" | "KGS">("USD")

  const totalDeposits = useMemo(() => state.deposits.reduce((sum, d) => sum + d.amount, 0), [state.deposits])
  const totalDebt = useMemo(() => state.loans.reduce((sum, l) => sum + l.remaining, 0), [state.loans])
  const progressPercent = (state.turn / state.maxTurns) * 100
  const currentMonth = Math.max(1, state.turn)

  const monthlyHistory = useMemo(() => {
    const months = Array.from({ length: Math.max(state.turn, 1) }, (_, idx) => idx + 1)
    const eventsByMonth = state.events.reduce<Record<number, typeof state.events>>((acc, event) => {
      acc[event.turn] ||= []
      acc[event.turn].push(event)
      return acc
    }, {})

    let runningBalance = state.profile?.initialBalance ?? 0

    return months.map((month) => {
      const events = eventsByMonth[month] ?? []
      const income = events.filter((event) => event.amount > 0).reduce((sum, event) => sum + event.amount, 0)
      const expense = events.filter((event) => event.amount < 0).reduce((sum, event) => sum + Math.abs(event.amount), 0)
      runningBalance += income - expense
      return {
        month,
        income,
        expense,
        balance: runningBalance,
      }
    })
  }, [state.events, state.profile?.initialBalance, state.turn])

  const initialBudgetCategories = useMemo<BudgetCategory[]>(
    () => [
      { label: "Housing", value: state.profile?.monthlyRent ?? 0, max: state.profile?.monthlyRent ?? 400, color: "#10b981" },
      { label: "Food", value: state.profile?.monthlyFood ?? 0, max: 200, color: "#3b82f6" },
      { label: "Transport", value: 100, max: 150, color: "#f59e0b" },
      { label: "Health", value: 80, max: 120, color: "#ef4444" },
      { label: "Entertainment", value: 120, max: 200, color: "#8b5cf6" },
      { label: "Savings", value: 100, max: 300, color: "#14b8a6" },
    ],
    [state.profile],
  )

  const [budgetCategories, setBudgetCategories] = useState<BudgetCategory[]>(initialBudgetCategories)

  useEffect(() => {
    setBudgetCategories(initialBudgetCategories)
  }, [initialBudgetCategories])

  const totalAllocated = useMemo(
    () => budgetCategories.reduce((sum, category) => sum + category.value, 0),
    [budgetCategories],
  )
  const remainingBudget = (state.profile?.monthlySalary ?? 0) - totalAllocated
  const totalInvested = useMemo(
    () => state.investments.reduce((sum, investment) => sum + investment.amount, 0),
    [state.investments],
  )
  const currentValue = useMemo(
    () => state.investments.reduce((sum, investment) => sum + investment.currentValue, 0),
    [state.investments],
  )
  const lastMonthInvestments = useMemo(
    () => state.investments.filter((investment) => investment.purchasedAt === state.turn),
    [state.investments, state.turn],
  )
  const totalGain = currentValue - totalInvested
  const gainPercent = totalInvested > 0 ? Math.round((totalGain / totalInvested) * 100) : 0

  const handleBudgetChange = (label: string, value: number) => {
    setBudgetCategories((prev) =>
      prev.map((category) =>
        category.label === label
          ? { ...category, value: Math.max(0, Math.min(category.max, value)) }
          : category,
      ),
    )
  }

  const translations = {
    en: {
      dashboard: "Dashboard",
      budgeting: "Budgeting",
      investments: "Investments",
      history: "History",
      settings: "Settings",
      gameProgress: "Game Progress",
      currentBalance: "Current Balance",
      monthlyIncome: "Monthly Income",
      currentMonth: "Current Month",
      nextMonth: "Next Month",
      bank: "Bank",
      stats: "Stats",
      totalInvested: "Total Invested",
      currentValue: "Current Value",
      totalGainLoss: "Total Gain/Loss",
      investmentPortfolio: "Investment Portfolio",
      purchasedAssets: "Purchased Assets",
      totalValue: "Total Value",
      noAssets: "No assets purchased yet",
      balanceHistory: "Balance History",
      incomeTrend: "Income Trend",
      currentMonthIncome: "Current Month Income",
      currentMonthBalance: "Current Month Balance",
      financialGrowth: "Financial Growth",
      spendingOverview: "Spending Overview",
      totalTransactions: "Total Transactions",
      totalIncome: "Total Income",
      totalExpenses: "Total Expenses",
      transactionHistory: "Transaction History",
      date: "Date",
      description: "Description",
      category: "Category",
      amount: "Amount",
      profileSettings: "Profile Settings",
      language: "Language",
      currency: "Currency",
      preferences: "Preferences",
      languageEnglish: "English",
      languageRussian: "Русский",
      languageKyrgyz: "Кыргызча",
      currencyUSD: "USD ($)",
      currencyEUR: "EUR (€)",
      currencyKGS: "KGS (сом)",
      totalValue: "Total Value",
      languageLabel: "Language",
      currencyLabel: "Currency",
      investNow: "Invest Now",
      insufficientBalance: "Insufficient Balance",
    },
    ru: {
      dashboard: "Панель",
      budgeting: "Бюджет",
      investments: "Инвестиции",
      history: "История",
      settings: "Настройки",
      gameProgress: "Прогресс игры",
      currentBalance: "Текущий баланс",
      monthlyIncome: "Месячный доход",
      currentMonth: "Текущий месяц",
      nextMonth: "Следующий месяц",
      bank: "Банк",
      stats: "Статистика",
      totalInvested: "Всего инвестировано",
      currentValue: "Текущая стоимость",
      totalGainLoss: "Прибыль/убыток",
      investmentPortfolio: "Инвестиционный портфель",
      purchasedAssets: "Приобретённые активы",
      noAssets: "Активов пока нет",
      balanceHistory: "История баланса",
      incomeTrend: "Тренд дохода",
      currentMonthIncome: "Доход за месяц",
      currentMonthBalance: "Баланс за месяц",
      financialGrowth: "Финансовый рост",
      spendingOverview: "Обзор расходов",
      totalTransactions: "Всего транзакций",
      totalIncome: "Всего доходов",
      totalExpenses: "Всего расходов",
      transactionHistory: "История транзакций",
      date: "Дата",
      description: "Описание",
      category: "Категория",
      amount: "Сумма",
      profileSettings: "Профиль",
      language: "Язык",
      currency: "Валюта",
      preferences: "Настройки",
      languageEnglish: "English",
      languageRussian: "Русский",
      languageKyrgyz: "Кыргызча",
      currencyUSD: "USD ($)",
      currencyEUR: "EUR (€)",
      currencyKGS: "KGS (сом)",
      totalValue: "Общая стоимость",
      languageLabel: "Язык",
      currencyLabel: "Валюта",
      investNow: "Инвестировать",
      insufficientBalance: "Недостаточно средств",
    },
    kg: {
      dashboard: "Башкы",
      budgeting: "Бюджет",
      investments: "Инвестициялар",
      history: "Тарых",
      settings: "Параметрлер",
      gameProgress: "Оюндун өсүшү",
      currentBalance: "Акыбал",
      monthlyIncome: "Айлык киреше",
      currentMonth: "Учурдагы ай",
      nextMonth: "Кийинки ай",
      bank: "Банк",
      stats: "Стат",
      totalInvested: "Жалпы инвестиция",
      currentValue: "Азыркы баа",
      totalGainLoss: "Пайда/жоготуу",
      investmentPortfolio: "Инвестициялык портфель",
      purchasedAssets: "Сатып алынган активдер",
      noAssets: "Активдер жок",
      balanceHistory: "Баланс тарыхы",
      incomeTrend: "Киреше тренди",
      currentMonthIncome: "Айдын кирешеси",
      currentMonthBalance: "Айдын балансы",
      financialGrowth: "Каржы өсүшү",
      spendingOverview: "Чыгымдар",
      totalTransactions: "Транзакциялар",
      totalIncome: "Жалпы киреше",
      totalExpenses: "Жалпы чыгым",
      transactionHistory: "Транзакция тарыхы",
      date: "Дата",
      description: "Түшүндүрмө",
      category: "Категория",
      amount: "Сом",
      profileSettings: "Профиль",
      language: "Тил",
      currency: "Валюта",
      preferences: "Параметрлер",
      languageEnglish: "English",
      languageRussian: "Русский",
      languageKyrgyz: "Кыргызча",
      currencyUSD: "USD ($)",
      currencyEUR: "EUR (€)",
      currencyKGS: "KGS (сом)",
      totalValue: "Жалпы нарк",
      languageLabel: "Тил",
      currencyLabel: "Валюта",
      investNow: "Инвестирөө",
      insufficientBalance: "Акча жетишсиз",
    },
  }

  const t = translations[language]
  const currencyRates: Record<typeof currency, number> = {
    USD: 1,
    EUR: 0.92,
    KGS: 85,
  }
  const currencySymbols: Record<typeof currency, string> = {
    USD: "$",
    EUR: "€",
    KGS: "",
  }

  const formatMoney = (value: number) => {
    const converted = Math.round(value * currencyRates[currency])
    const formatted = fmt(Math.abs(converted))
    if (currency === "KGS") {
      return `${formatted} сом`
    }
    return `${converted < 0 ? "-" : ""}${currencySymbols[currency]}${formatted}`
  }

  return (
    <div className="min-h-screen bg-emerald-50 text-slate-900">
      <div className="mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-5 shadow-sm backdrop-blur-xl">
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-emerald-700">FinSim</p>
            <p className="mt-1 text-sm text-slate-500">Financial Literacy</p>
          </div>
          <nav className="space-y-2">
            {navItems.map(({ id, Icon }) => {
              const active = id === activeView
              return (
                <button
                  key={id}
                  onClick={() => setActiveView(id)}
                  className={`flex w-full items-center gap-3 rounded-3xl px-4 py-3 text-left text-sm font-medium transition ${
                    active
                      ? "bg-emerald-100 text-emerald-800 shadow"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {t[id]}
                </button>
              )
            })}
          </nav>
        </aside>

        <main className="space-y-6">
          <section className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-6 shadow-sm backdrop-blur-xl">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">{t.gameProgress}</p>
                <div className="flex items-center gap-4">
                  <div className="min-w-0 flex-1">
                    <Progress value={progressPercent} className="h-3 rounded-full" />
                  </div>
                  <span className="text-sm font-semibold text-slate-700">{currentMonth}/{state.maxTurns}</span>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <SummaryTile label={t.currentBalance} value={formatMoney(state.balance)} />
                <SummaryTile label={t.monthlyIncome} value={formatMoney(state.profile?.monthlySalary ?? 0)} valueClass="text-emerald-700" />
                <SummaryTile label={t.currentMonth} value={`${currentMonth}/${state.maxTurns}`} />
              </div>

              <div className="flex flex-col gap-3 xl:items-end">
                <Button size="lg" className="min-w-[12rem] gap-2" onClick={onNextTurn}>
                  <ArrowRight className="h-4 w-4" />
                  {t.nextMonth}
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={onOpenBank}>
                    {t.bank}
                  </Button>
                  <Button variant="outline" size="sm" onClick={onViewStats}>
                    {t.stats}
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {activeView === "dashboard" && (
            <section className="space-y-6">
              <div className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
                <Card className="overflow-hidden">
                  <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <CardTitle className="text-base">Financial Growth</CardTitle>
                    <div className="grid grid-cols-2 gap-2 rounded-full bg-slate-100 p-1">
                      <button
                        type="button"
                        onClick={() => setActiveGrowthChart("balance")}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                          activeGrowthChart === "balance"
                            ? "bg-white text-slate-900 shadow"
                            : "text-slate-500 hover:text-slate-900"
                        }`}
                      >
                        Balance History
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveGrowthChart("income")}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                          activeGrowthChart === "income"
                            ? "bg-white text-slate-900 shadow"
                            : "text-slate-500 hover:text-slate-900"
                        }`}
                      >
                        Income Trend
                      </button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-5 p-6">
                    <div className="rounded-[1.5rem] bg-gradient-to-b from-emerald-100 to-slate-50 p-4 shadow-inner">
                      <div className="h-[280px] rounded-[1.25rem] border border-dashed border-slate-200 bg-white/70 p-4">
                        <GrowthLineChart data={monthlyHistory} type={activeGrowthChart} />
                      </div>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-3xl bg-slate-50 p-4">
                        <p className="text-sm font-medium text-slate-600">Current Month Income</p>
                        <p className="mt-2 text-xl font-semibold text-emerald-700">${fmt(monthlyHistory[monthlyHistory.length - 1]?.income ?? 0)}</p>
                      </div>
                      <div className="rounded-3xl bg-slate-50 p-4">
                        <p className="text-sm font-medium text-slate-600">Current Month Balance</p>
                        <p className="mt-2 text-xl font-semibold text-slate-900">${fmt(monthlyHistory[monthlyHistory.length - 1]?.balance ?? 0)}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid gap-6">
                  <Card className="overflow-hidden">
                    <CardHeader>
                      <CardTitle className="text-base">{t.investmentPortfolio}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-[1.5rem] bg-slate-100 p-4">
                          <p className="text-sm text-slate-500">{t.totalInvested}</p>
                          <p className="mt-3 text-2xl font-semibold text-slate-900">{formatMoney(totalInvested)}</p>
                        </div>
                        <div className="rounded-[1.5rem] bg-slate-100 p-4">
                          <p className="text-sm text-slate-500">{t.currentValue}</p>
                          <p className="mt-3 text-2xl font-semibold text-emerald-700">{formatMoney(currentValue)}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="overflow-hidden">
                    <CardHeader>
                      <CardTitle className="text-base">{t.purchasedAssets}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <p className="text-sm text-slate-500">{t.totalValue}: {formatMoney(currentValue)}</p>
                      {lastMonthInvestments.length === 0 ? (
                        <div className="mt-6 rounded-3xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
                          {t.noAssets}
                        </div>
                      ) : (
                        <div className="mt-4 max-h-[32rem] space-y-3 overflow-y-auto pr-1">
                          {lastMonthInvestments.map((investment) => (
                            <div key={investment.id} className="rounded-3xl bg-slate-50 p-4">
                              <div className="flex items-center justify-between gap-3">
                                <div>
                                  <p className="font-semibold text-slate-900">{investment.title}</p>
                                  <p className="text-xs text-slate-500">{investment.risk} risk</p>
                                </div>
                                <div className="text-right text-sm">
                                  <p className="font-semibold">{formatMoney(investment.currentValue)}</p>
                                  <p className="text-muted-foreground">{t.currentValue}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>

              <EventFeed events={state.events} currentTurn={state.turn} />
            </section>
          )}

          {activeView === "budgeting" && (
            <section className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <StatPanel label="Monthly Income" value={`$${fmt(state.profile?.monthlySalary ?? 0)}`} icon={<Wallet className="h-5 w-5 text-emerald-700" />} />
                <StatPanel label="Total Allocated" value={`$${fmt(totalAllocated)}`} icon={<ChartLine className="h-5 w-5 text-sky-600" />} />
                <StatPanel label="Remaining" value={`${remainingBudget >= 0 ? "$" + fmt(remainingBudget) : "-$" + fmt(Math.abs(remainingBudget))}`} icon={<CreditCard className="h-5 w-5 text-rose-600" />} valueClass={remainingBudget < 0 ? "text-destructive" : "text-emerald-700"} />
              </div>

              <div className="grid gap-6 xl:grid-cols-[1.45fr_0.95fr]">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Budget Allocation</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 p-6">
                    {budgetCategories.map((category) => (
                      <BudgetBar key={category.label} category={category} onChange={(value) => handleBudgetChange(category.label, value)} />
                    ))}
                  </CardContent>
                </Card>

                <Card className="overflow-hidden">
                  <CardHeader>
                    <CardTitle className="text-base">Spending Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6 p-6">
                    <SpendingDonut categories={budgetCategories} />
                    <div className="grid gap-3">
                      {budgetCategories.map((category) => (
                        <div key={category.label} className="flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                          <div className="flex items-center gap-3">
                            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: category.color }} />
                            <span>{category.label}</span>
                          </div>
                          <span className="font-semibold text-slate-900">${fmt(category.value)}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          )}

          {activeView === "investments" && (
            <section className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <StatPanel label={t.totalInvested} value={formatMoney(totalInvested)} icon={<TrendingUp className="h-5 w-5 text-slate-700" />} />
                <StatPanel label={t.currentValue} value={formatMoney(currentValue)} icon={<Sparkles className="h-5 w-5 text-emerald-700" />} valueClass="text-emerald-700" />
                <StatPanel label={t.totalGainLoss} value={`${totalGain >= 0 ? "+" : "-"}${formatMoney(Math.abs(totalGain))} (${totalGain >= 0 ? "+" : ""}${gainPercent}%)`} icon={<TrendingUp className="h-5 w-5 text-emerald-700" />} valueClass={totalGain >= 0 ? "text-emerald-700" : "text-destructive"} />
              </div>

              <div className="grid gap-4 xl:grid-cols-2">
                {INVESTMENT_OPPORTUNITIES.map((opportunity) => {
                  const enabled = state.balance >= opportunity.minInvestment
                  return (
                    <Card key={opportunity.id} className={enabled ? "border-slate-200" : "border-emerald-100"}>
                      <CardContent className="space-y-4 p-6">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h2 className="text-base font-semibold text-slate-900">{opportunity.title}</h2>
                            <p className="mt-1 text-sm text-slate-500">{opportunity.risk} risk opportunity</p>
                          </div>
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            opportunity.risk === "High"
                              ? "bg-rose-100 text-rose-700"
                              : opportunity.risk === "Low"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-amber-100 text-amber-700"
                          }`}>
                            {opportunity.risk}
                          </span>
                        </div>
                        <div className="grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
                          <div>{t.currencyLabel}</div>
                          <div className="font-semibold text-slate-900">{formatMoney(opportunity.minInvestment)}</div>
                          <div>{t.currentValue}</div>
                          <div className="font-semibold text-slate-900">{opportunity.expectedReturn}</div>
                        </div>
                        <Button
                          variant={enabled ? "default" : "outline"}
                          className="w-full"
                          size="lg"
                          disabled={!enabled}
                          onClick={() => enabled && onInvest(opportunity.id)}
                        >
                          {enabled ? t.investNow : t.insufficientBalance}
                        </Button>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </section>
          )}

          {activeView === "history" && (
            <section className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <StatPanel label="Total Transactions" value={`${state.events.length}`} icon={<Clock3 className="h-5 w-5 text-slate-700" />} />
                <StatPanel label="Total Income" value={`$${fmt(state.totalIncome)}`} icon={<TrendingUp className="h-5 w-5 text-emerald-700" />} valueClass="text-emerald-700" />
                <StatPanel label="Total Expenses" value={`$${fmt(state.totalExpenses)}`} icon={<TrendingDown className="h-5 w-5 text-rose-600" />} valueClass="text-destructive" />
              </div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Transaction History</CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto p-6">
                  <table className="min-w-full text-left text-sm text-slate-600">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="py-3 pr-6">Date</th>
                        <th className="py-3 pr-6">Description</th>
                        <th className="py-3 pr-6">Category</th>
                        <th className="py-3 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {state.events.map((event) => (
                        <tr key={event.id}>
                          <td className="py-4 pr-6 font-medium text-slate-700">Month {event.turn}</td>
                          <td className="py-4 pr-6">{event.title}</td>
                          <td className="py-4 pr-6 text-slate-500 uppercase tracking-[0.15em]">{event.category}</td>
                          <td className={`py-4 text-right font-semibold ${event.amount >= 0 ? "text-emerald-700" : "text-destructive"}`}>
                            {event.amount >= 0 ? "+" : "-"}${fmt(Math.abs(event.amount))}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </section>
          )}

          {activeView === "settings" && (
            <section className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Profile Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 p-6">
                  <SettingRow label="Role" value={state.profile?.label ?? "—"} />
                  <SettingRow label="Starting Balance" value={`$${fmt(state.profile?.initialBalance ?? 0)}`} />
                  <SettingRow label="Monthly Income" value={`$${fmt(state.profile?.monthlySalary ?? 0)}`} valueClass="text-emerald-700" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Notifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 p-6">
                  <ToggleRow
                    icon={<Bell className="h-4 w-4 text-emerald-700" />}
                    label="Event Notifications"
                    description="Get notified about random events"
                    enabled={notificationsEnabled}
                    onToggle={() => setNotificationsEnabled((value) => !value)}
                  />
                  <ToggleRow
                    icon={<ShieldCheck className="h-4 w-4 text-sky-700" />}
                    label="Budget Alerts"
                    description="Alert when exceeding budget limits"
                    enabled={budgetAlertsEnabled}
                    onToggle={() => setBudgetAlertsEnabled((value) => !value)}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">{t.preferences}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 p-6">
                  <div className="grid gap-4">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">{t.languageLabel}</label>
                      <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value as "en" | "ru" | "kg")}
                        className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-emerald-300 focus:outline-none"
                      >
                        <option value="en">{t.languageEnglish}</option>
                        <option value="ru">{t.languageRussian}</option>
                        <option value="kg">{t.languageKyrgyz}</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">{t.currencyLabel}</label>
                      <select
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value as "USD" | "EUR" | "KGS")}
                        className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-emerald-300 focus:outline-none"
                      >
                        <option value="USD">{t.currencyUSD}</option>
                        <option value="EUR">{t.currencyEUR}</option>
                        <option value="KGS">{t.currencyKGS}</option>
                      </select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base text-rose-700">Danger Zone</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 p-6">
                  <p className="text-sm text-slate-600">
                    This will delete all your progress and start a new game.
                  </p>
                  <Button variant="destructive" size="lg" className="w-full" onClick={onRestart}>
                    Reset Game Progress
                  </Button>
                </CardContent>
              </Card>
            </section>
          )}
        </main>
      </div>
    </div>
  )
}

function SummaryTile({
  label,
  value,
  valueClass = "text-slate-900",
}: {
  label: string
  value: string
  valueClass?: string
}) {
  return (
    <div className="rounded-3xl bg-slate-50 px-4 py-5 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`mt-3 text-xl font-semibold ${valueClass}`}>{value}</p>
    </div>
  )
}

function StatPanel({
  label,
  value,
  icon,
  valueClass = "text-slate-900",
}: {
  label: string
  value: string
  icon: React.ReactNode
  valueClass?: string
}) {
  return (
    <div className="rounded-3xl bg-slate-50 p-5 shadow-sm">
      <div className="flex items-center gap-3 text-slate-500">
        {icon}
        <span className="text-sm font-medium">{label}</span>
      </div>
      <p className={`mt-4 text-2xl font-semibold ${valueClass}`}>{value}</p>
    </div>
  )
}

function BudgetBar({
  category,
  onChange,
}: {
  category: BudgetCategory
  onChange: (value: number) => void
}) {
  const width = Math.min(100, Math.round((category.value / category.max) * 100))

  return (
    <div className="rounded-3xl bg-slate-50 p-4 shadow-sm">
      <div className="flex items-center justify-between text-sm text-slate-600">
        <span>{category.label}</span>
        <span className="font-semibold text-slate-900">${fmt(category.value)} / ${fmt(category.max)}</span>
      </div>
      <div className="mt-3 h-3 rounded-full bg-slate-200">
        <div className="h-3 rounded-full" style={{ width: `${width}%`, backgroundColor: category.color }} />
      </div>
      <div className="mt-4 flex items-center gap-3">
        <input
          type="range"
          min={0}
          max={category.max}
          value={category.value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="w-full accent-emerald-500"
        />
        <input
          type="number"
          min={0}
          max={category.max}
          value={category.value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="w-20 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-emerald-300"
        />
      </div>
    </div>
  )
}

function SpendingDonut({
  categories,
}: {
  categories: BudgetCategory[]
}) {
  const total = categories.reduce((sum, category) => sum + category.value, 0)
  const segments = categories.filter((category) => category.value > 0)
  const gradient = segments
    .reduce((acc, category, index) => {
      const start = segments.slice(0, index).reduce((sum, current) => sum + current.value, 0) / (total || 1)
      const end = start + category.value / (total || 1)
      return `${acc}${category.color} ${Math.round(start * 100)}% ${Math.round(end * 100)}%${index < segments.length - 1 ? ", " : ""}`
    }, "") || "#e2e8f0 0% 100%"

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className="relative h-48 w-48 rounded-full border border-slate-200"
        style={{ background: `conic-gradient(${gradient})` }}
      >
        <div className="absolute inset-8 rounded-full bg-white" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center text-center">
            <span className="text-base font-semibold text-slate-900">Spending</span>
            <span className="text-sm text-slate-500">${fmt(total)}</span>
          </div>
        </div>
      </div>
      <div className="grid w-full gap-2 text-sm text-slate-600">
        {segments.map((category) => (
          <div key={category.label} className="flex items-center justify-between gap-4 rounded-3xl bg-slate-50 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: category.color }} />
              <span>{category.label}</span>
            </div>
            <span className="font-semibold text-slate-900">{Math.round((category.value / (total || 1)) * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function getSmoothPath(points: Array<{ x: number; y: number }>): string {
  if (points.length === 0) return ""
  if (points.length === 1) return `M${points[0].x},${points[0].y}`

  const controlPoints = points.map((point, index) => {
    const prev = points[index - 1] ?? point
    const next = points[index + 1] ?? point
    const nextNext = points[index + 2] ?? next
    const dx = (next.x - prev.x) * 0.2
    const dy = (next.y - prev.y) * 0.2
    return {
      cp1x: point.x + dx,
      cp1y: point.y + dy,
      cp2x: next.x - ((nextNext.x - point.x) * 0.2),
      cp2y: next.y - ((nextNext.y - point.y) * 0.2),
    }
  })

  return points.reduce((path, point, index) => {
    if (index === 0) return `M${point.x},${point.y}`
    const prevCp = controlPoints[index - 1]
    return `${path} C${prevCp.cp1x},${prevCp.cp1y} ${prevCp.cp2x},${prevCp.cp2y} ${point.x},${point.y}`
  }, "")
}

function GrowthLineChart({
  data,
  type,
}: {
  data: Array<{ month: number; income: number; expense: number; balance: number }>
  type: "balance" | "income"
}) {
  const values = data.map((entry) => (type === "balance" ? entry.balance : entry.income))
  const maxValue = Math.max(...values, 1)
  const chartWidth = 720
  const chartHeight = 280
  const padding = 24
  const usableWidth = chartWidth - padding * 2
  const usableHeight = chartHeight - padding * 2

  const points = data.map((entry, index) => {
    const x = data.length === 1 ? chartWidth / 2 : padding + (index / (data.length - 1)) * usableWidth
    const y = padding + usableHeight - (entry[type] / maxValue) * usableHeight
    return { x, y, month: entry.month, value: entry[type] }
  })

  const linePath = getSmoothPath(points)
  const areaPath = `${linePath} L${points[points.length - 1].x},${chartHeight - padding} L${points[0].x},${chartHeight - padding} Z`
  const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

  return (
    <div className="h-full w-full">
      <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="h-full w-full">
        <defs>
          <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0f766e" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
        </defs>

        <g opacity="0.45">
          {[0, 1, 2, 3].map((index) => {
            const y = padding + (usableHeight / 3) * index
            return (
              <line
                key={index}
                x1={padding}
                y1={y}
                x2={chartWidth - padding}
                y2={y}
                stroke="#94a3b8"
                strokeWidth="1"
                strokeDasharray="4 8"
              />
            )
          })}
        </g>

        <path d={areaPath} fill="url(#areaGradient)" />
        <path
          d={linePath}
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {points.map((point, idx) => (
          <g key={idx}>
            <circle cx={point.x} cy={point.y} r="5" fill="#ffffff" stroke="#059669" strokeWidth="2" />
          </g>
        ))}

        {points.map((point, idx) => (
          <text key={`label-${idx}`} x={point.x} y={chartHeight - padding + 18} textAnchor="middle" fontSize="12" fill="#475569">
            {monthLabels[point.month - 1] ?? point.month}
          </text>
        ))}
      </svg>

      <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-slate-500 sm:grid-cols-6">
        {points.map((point) => (
          <div key={point.month} className="text-center">
            <div className="font-semibold text-slate-700">{monthLabels[point.month - 1] ?? point.month}</div>
            <div>{type === "balance" ? "$" + fmt(point.value) : "$" + fmt(point.value)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SettingRow({
  label,
  value,
  valueClass = "text-slate-900",
}: {
  label: string
  value: string
  valueClass?: string
}) {
  return (
    <div className="rounded-3xl bg-slate-50 px-4 py-4 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`mt-2 text-sm font-semibold ${valueClass}`}>{value}</p>
    </div>
  )
}

function ToggleRow({
  icon,
  label,
  description,
  enabled,
  onToggle,
}: {
  icon: React.ReactNode
  label: string
  description: string
  enabled: boolean
  onToggle: () => void
}) {
  return (
    <div className="flex items-center justify-between rounded-3xl bg-slate-50 px-4 py-4 shadow-sm">
      <div>
        <div className="flex items-center gap-2 text-sm font-medium text-slate-900">
          {icon}
          {label}
        </div>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      <button
        type="button"
        onClick={onToggle}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
          enabled ? "bg-emerald-500" : "bg-slate-300"
        }`}
      >
        <span
          className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
            enabled ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  )
}
