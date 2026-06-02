// ===== DATA MODELS =====

export type ProfileType = "student" | "specialist" | "freelancer" | "entrepreneur" | "single-parent" | "retiree"

export interface Profile {
  type: ProfileType
  label: string
  description: string
  initialBalance: number
  monthlySalary: number
  monthlyRent: number
  monthlyFood: number
}

export interface Deposit {
  id: string
  amount: number
  interestRate: number
  openedAt: number // turn number
}

export interface Loan {
  id: string
  principal: number
  remaining: number
  interestRate: number
  monthlyPayment: number
  takenAt: number // turn number
}

export type EventCategory = "income" | "expense" | "neutral"

export type InvestmentRisk = "Low" | "Medium" | "High"

export interface DecisionOption {
  id: string
  label: string
  impact: number
  description: string
}

export interface InvestmentOpportunity {
  id: string
  title: string
  description: string
  risk: InvestmentRisk
  minInvestment: number
  expectedReturn: string
}

export interface Investment extends InvestmentOpportunity {
  amount: number
  currentValue: number
  purchasedAt: number
}

export interface GameEvent {
  id: string
  turn: number
  title: string
  description: string
  amount: number
  category: EventCategory
  decisionOptions?: DecisionOption[]
  resolved?: boolean
}

export interface GameState {
  profile: Profile | null
  balance: number
  totalIncome: number
  totalExpenses: number
  deposits: Deposit[]
  loans: Loan[]
  investments: Investment[]
  events: GameEvent[]
  turn: number
  maxTurns: number
  isGameOver: boolean
  phase: "profile-select" | "playing" | "summary"
}

// ===== PROFILES =====

export const PROFILES: Record<ProfileType, Profile> = {
  student: {
    type: "student",
    label: "Student",
    description: "Low income from part-time work, but also lower expenses. Living in a dorm with a tight budget.",
    initialBalance: 500,
    monthlySalary: 800,
    monthlyRent: 200,
    monthlyFood: 150,
  },
  specialist: {
    type: "specialist",
    label: "Young Specialist",
    description: "Higher salary from a full-time job, but also higher living costs. Renting an apartment in the city.",
    initialBalance: 2000,
    monthlySalary: 3500,
    monthlyRent: 1200,
    monthlyFood: 400,
  },
  freelancer: {
    type: "freelancer",
    label: "Freelancer",
    description: "Unpredictable income from project-based work. Some months are great, others are lean. Low starting savings.",
    initialBalance: 800,
    monthlySalary: 2200,
    monthlyRent: 900,
    monthlyFood: 300,
  },
  entrepreneur: {
    type: "entrepreneur",
    label: "Entrepreneur",
    description: "You invested most of your savings into a startup. Minimal salary for now, but big dreams and big expenses.",
    initialBalance: 300,
    monthlySalary: 1500,
    monthlyRent: 1000,
    monthlyFood: 350,
  },
  "single-parent": {
    type: "single-parent",
    label: "Single Parent",
    description: "Decent salary, but high costs of raising a child alone. Childcare and extra groceries eat into every paycheck.",
    initialBalance: 1200,
    monthlySalary: 3000,
    monthlyRent: 1100,
    monthlyFood: 600,
  },
  retiree: {
    type: "retiree",
    label: "Retiree",
    description: "Living on a fixed pension with some savings. Medical costs are high, and every dollar counts.",
    initialBalance: 5000,
    monthlySalary: 1200,
    monthlyRent: 700,
    monthlyFood: 350,
  },
}

export const INVESTMENT_OPPORTUNITIES: InvestmentOpportunity[] = [
  {
    id: "stocks",
    title: "Stock Market",
    description: "Buy shares in a growing portfolio with higher risk.",
    risk: "High",
    minInvestment: 100,
    expectedReturn: "5-15%",
  },
  {
    id: "bonds",
    title: "Government Bonds",
    description: "Stable government-backed bonds with lower volatility.",
    risk: "Low",
    minInvestment: 200,
    expectedReturn: "2-4%",
  },
  {
    id: "crypto",
    title: "Cryptocurrency",
    description: "High-risk digital assets with chance of strong gains.",
    risk: "High",
    minInvestment: 50,
    expectedReturn: "10-30%",
  },
  {
    id: "real-estate",
    title: "Real Estate Fund",
    description: "Diversified property investments with medium risk.",
    risk: "Medium",
    minInvestment: 500,
    expectedReturn: "4-8%",
  },
]

// ===== RANDOM EVENTS =====

interface EventTemplate {
  title: string
  description: string
  amountRange: [number, number] // [min, max]
  category: EventCategory
  probability: number // 0-1
  decisionOptions?: DecisionOption[]
}

const RANDOM_EVENTS: EventTemplate[] = [
  // ---- INCOME EVENTS (small amounts, low probability) ----
  { title: "Freelance Gig", description: "You completed a small freelance task.", amountRange: [80, 250], category: "income", probability: 0.05 },
  { title: "Tax Refund", description: "You received a modest tax refund.", amountRange: [50, 150], category: "income", probability: 0.03 },
  { title: "Birthday Gift", description: "A relative sent you a little money for your birthday.", amountRange: [20, 80], category: "income", probability: 0.03 },
  { title: "Cashback Bonus", description: "Your bank card cashback accumulated!", amountRange: [10, 40], category: "income", probability: 0.04 },
  { title: "Sold Old Items", description: "You sold some old stuff on a marketplace app.", amountRange: [15, 70], category: "income", probability: 0.03 },
  { title: "Work Bonus", description: "A small performance bonus from work.", amountRange: [100, 300], category: "income", probability: 0.02 },
  { title: "Side Hustle Payout", description: "Your side hustle brought in a little extra.", amountRange: [40, 120], category: "income", probability: 0.03 },
  { title: "Survey Rewards", description: "You completed paid online surveys and cashed out.", amountRange: [5, 25], category: "income", probability: 0.04 },
  { title: "Tutoring Session", description: "You gave a private tutoring lesson.", amountRange: [20, 60], category: "income", probability: 0.03 },
  { title: "Found Money", description: "You found some cash on the sidewalk. Lucky!", amountRange: [5, 20], category: "income", probability: 0.02 },
  { title: "Investment Dividend", description: "A small stock investment paid dividends.", amountRange: [10, 50], category: "income", probability: 0.02 },
  { title: "Referral Reward", description: "A friend signed up with your referral code.", amountRange: [10, 35], category: "income", probability: 0.03 },

  // ---- EXPENSE EVENTS (larger amounts, higher probability) ----
  { title: "Broken Phone", description: "Your phone screen cracked. Repair needed.", amountRange: [200, 500], category: "expense", probability: 0.09 },
  { title: "Medical Bill", description: "An unexpected visit to the doctor.", amountRange: [150, 450], category: "expense", probability: 0.08 },
  {
    title: "Car Repair",
    description: "Your car needs urgent maintenance. The mechanic recommends fixing it now.",
    amountRange: [0, 0],
    category: "expense",
    probability: 0.06,
    decisionOptions: [
      {
        id: "fix_now",
        label: "Fix Immediately",
        impact: -150,
        description: "Repair now to avoid a bigger problem later.",
      },
      {
        id: "delay_repair",
        label: "Delay Repair (Risky)",
        impact: -60,
        description: "Pay less now, but risk a larger repair later.",
      },
    ],
  },
  { title: "Impulse Shopping", description: "You couldn't resist a flash sale...", amountRange: [100, 350], category: "expense", probability: 0.10 },
  { title: "Utility Spike", description: "Higher than usual utility bill this month.", amountRange: [60, 180], category: "expense", probability: 0.09 },
  { title: "Friend's Wedding", description: "Time to buy a gift for a friend's wedding.", amountRange: [150, 400], category: "expense", probability: 0.06 },
  { title: "Parking Fine", description: "You got a parking ticket.", amountRange: [80, 200], category: "expense", probability: 0.08 },
  { title: "Friend's Birthday Party", description: "It's your friend's birthday! You chipped in for a group gift and dinner.", amountRange: [80, 250], category: "expense", probability: 0.09 },
  { title: "Refrigerator Broke Down", description: "Your fridge stopped working. Emergency repair call!", amountRange: [250, 650], category: "expense", probability: 0.06 },
  { title: "Train Ticket", description: "Weekend trip with friends by train. Tickets weren't cheap!", amountRange: [100, 350], category: "expense", probability: 0.08 },
  { title: "Laptop Issues", description: "Your laptop fan is dying. Time for a replacement part.", amountRange: [150, 400], category: "expense", probability: 0.06 },
  { title: "Dental Visit", description: "A routine dental check-up turned into a filling.", amountRange: [200, 500], category: "expense", probability: 0.07 },
  { title: "Pet Emergency", description: "Your pet needed an unexpected vet visit.", amountRange: [200, 600], category: "expense", probability: 0.05 },
  { title: "Concert Tickets", description: "Your favorite band is in town. You couldn't say no!", amountRange: [80, 300], category: "expense", probability: 0.07 },
  { title: "Subscription Overload", description: "You realized you're paying for 5 streaming services.", amountRange: [50, 130], category: "expense", probability: 0.08 },
  { title: "Clothing Emergency", description: "You ripped your only work pants. New wardrobe item needed.", amountRange: [80, 200], category: "expense", probability: 0.07 },
  { title: "Flat Tire", description: "Rode over a nail. Need a new tire.", amountRange: [120, 350], category: "expense", probability: 0.06 },
  { title: "Water Leak", description: "A pipe burst under the sink. Plumber called!", amountRange: [200, 500], category: "expense", probability: 0.05 },
  { title: "Speeding Ticket", description: "You were going a bit too fast...", amountRange: [150, 400], category: "expense", probability: 0.06 },
  { title: "Book Haul", description: "You went to the bookstore and got carried away.", amountRange: [40, 120], category: "expense", probability: 0.07 },
  { title: "Gym Membership", description: "New year, new you? You signed up for the gym.", amountRange: [50, 100], category: "expense", probability: 0.06 },
  { title: "Holiday Gifts", description: "Holiday season means gifts for family and friends.", amountRange: [150, 500], category: "expense", probability: 0.06 },
  { title: "Coffee Addiction", description: "You spent way too much at the coffee shop this month.", amountRange: [50, 150], category: "expense", probability: 0.08 },
  { title: "Moving Costs", description: "Helping a friend move. Rented a van and bought pizza.", amountRange: [80, 200], category: "expense", probability: 0.05 },

  // ---- NEUTRAL EVENTS ----
  { title: "Quiet Month", description: "Nothing unusual happened this month.", amountRange: [0, 0], category: "neutral", probability: 0.04 },
  { title: "Budget Review", description: "You spent the evening reviewing your finances. No impact, but good habit!", amountRange: [0, 0], category: "neutral", probability: 0.02 },
  { title: "Free Event", description: "You attended a free community event. Fun and free!", amountRange: [0, 0], category: "neutral", probability: 0.02 },
  { title: "Library Visit", description: "You borrowed books from the library instead of buying them. Smart!", amountRange: [0, 0], category: "neutral", probability: 0.02 },
  { title: "Home Cooking", description: "You cooked all meals at home this month. Already in the budget!", amountRange: [0, 0], category: "neutral", probability: 0.02 },
]

// ===== FORMATTING =====

/** Deterministic number formatter that avoids locale-dependent toLocaleString */
export function fmt(n: number): string {
  const abs = Math.abs(Math.round(n))
  const str = abs.toString()
  const parts: string[] = []
  for (let i = str.length; i > 0; i -= 3) {
    parts.unshift(str.slice(Math.max(0, i - 3), i))
  }
  return (n < 0 ? "-" : "") + parts.join(",")
}

// ===== HELPER FUNCTIONS =====

let eventIdCounter = 0

function generateId(): string {
  eventIdCounter++
  return `evt-${eventIdCounter}-${Date.now()}`
}

function randomInRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function pickRandomEvent(): EventTemplate {
  const totalWeight = RANDOM_EVENTS.reduce((sum, e) => sum + e.probability, 0)
  let r = Math.random() * totalWeight
  for (const event of RANDOM_EVENTS) {
    r -= event.probability
    if (r <= 0) return event
  }
  return RANDOM_EVENTS[RANDOM_EVENTS.length - 1]
}

// ===== GAME ENGINE =====

export function createInitialState(): GameState {
  eventIdCounter = 0
  return {
    profile: null,
    balance: 0,
    totalIncome: 0,
    totalExpenses: 0,
    deposits: [],
    loans: [],
    investments: [],
    events: [],
    turn: 0,
    maxTurns: 12,
    isGameOver: false,
    phase: "profile-select",
  }
}

export function selectProfile(state: GameState, profileType: ProfileType): GameState {
  const profile = PROFILES[profileType]
  return {
    ...state,
    profile,
    balance: profile.initialBalance,
    phase: "playing",
    turn: 0,
  }
}

export function advanceTurn(state: GameState): GameState {
  if (!state.profile || state.isGameOver) return state

  const newTurn = state.turn + 1
  const newEvents: GameEvent[] = []
  let balanceChange = 0

  // 1. Monthly salary
  const salaryEvent: GameEvent = {
    id: generateId(),
    turn: newTurn,
    title: "Monthly Salary",
    description: `You received your ${state.profile.type === "student" ? "part-time" : "full-time"} salary.`,
    amount: state.profile.monthlySalary,
    category: "income",
  }
  newEvents.push(salaryEvent)
  balanceChange += state.profile.monthlySalary

  // 2. Monthly rent
  const rentEvent: GameEvent = {
    id: generateId(),
    turn: newTurn,
    title: "Rent Payment",
    description: `Monthly ${state.profile.type === "student" ? "dorm" : "apartment"} rent.`,
    amount: -state.profile.monthlyRent,
    category: "expense",
  }
  newEvents.push(rentEvent)
  balanceChange -= state.profile.monthlyRent

  // 3. Food expenses
  const foodEvent: GameEvent = {
    id: generateId(),
    turn: newTurn,
    title: "Food & Groceries",
    description: "Monthly food and grocery expenses.",
    amount: -state.profile.monthlyFood,
    category: "expense",
  }
  newEvents.push(foodEvent)
  balanceChange -= state.profile.monthlyFood

  // 4. Random event
  const template = pickRandomEvent()
  if (template.decisionOptions) {
    newEvents.push({
      id: generateId(),
      turn: newTurn,
      title: template.title,
      description: template.description,
      amount: 0,
      category: template.category,
      decisionOptions: template.decisionOptions,
      resolved: false,
    })
  } else if (template.category !== "neutral") {
    const rawAmount = randomInRange(template.amountRange[0], template.amountRange[1])
    const amount = template.category === "expense" ? -rawAmount : rawAmount
    const randomEvent: GameEvent = {
      id: generateId(),
      turn: newTurn,
      title: template.title,
      description: template.description,
      amount,
      category: template.category,
    }
    newEvents.push(randomEvent)
    balanceChange += amount
  } else {
    newEvents.push({
      id: generateId(),
      turn: newTurn,
      title: template.title,
      description: template.description,
      amount: 0,
      category: "neutral",
    })
  }

  // 5. Deposit interest (5% annual = ~0.4% monthly)
  let depositIncome = 0
  const updatedDeposits = state.deposits.map((d) => {
    const interest = Math.round(d.amount * (d.interestRate / 12))
    depositIncome += interest
    return { ...d, amount: d.amount + interest }
  })
  if (depositIncome > 0) {
    newEvents.push({
      id: generateId(),
      turn: newTurn,
      title: "Deposit Interest",
      description: `Earned interest on your savings deposit(s).`,
      amount: depositIncome,
      category: "income",
    })
    balanceChange += depositIncome
  }

  // 6. Investment growth
  const updatedInvestments = state.investments.map((investment) => {
    const growthRanges: Record<InvestmentRisk, [number, number]> = {
      Low: [0.01, 0.03],
      Medium: [0.02, 0.05],
      High: [-0.03, 0.1],
    }
    const [minRate, maxRate] = growthRanges[investment.risk]
    const growth = randomInRange(Math.round(minRate * 1000), Math.round(maxRate * 1000)) / 1000
    const newValue = Math.max(0, Math.round(investment.currentValue * (1 + growth)))
    return { ...investment, currentValue: newValue }
  })

  const currentValueGain = updatedInvestments.reduce((sum, investment, idx) => {
    const previousValue = state.investments[idx]?.currentValue ?? investment.amount
    return sum + Math.max(0, investment.currentValue - previousValue)
  }, 0)
  if (currentValueGain > 0) {
    newEvents.push({
      id: generateId(),
      turn: newTurn,
      title: "Investment Growth",
      description: "Your investment portfolio changed in value this month.",
      amount: currentValueGain,
      category: "income",
    })
    balanceChange += currentValueGain
  }

  // 6. Loan payments
  let loanPayments = 0
  const updatedLoans = state.loans
    .map((l) => {
      const payment = Math.min(l.monthlyPayment, l.remaining)
      loanPayments += payment
      return { ...l, remaining: l.remaining - payment }
    })
    .filter((l) => l.remaining > 0)

  if (loanPayments > 0) {
    newEvents.push({
      id: generateId(),
      turn: newTurn,
      title: "Loan Payment",
      description: "Monthly loan repayment with interest.",
      amount: -loanPayments,
      category: "expense",
    })
    balanceChange -= loanPayments
  }

  // Calculate totals
  const incomeThisTurn = newEvents
    .filter((e) => e.amount > 0)
    .reduce((sum, e) => sum + e.amount, 0)
  const expensesThisTurn = newEvents
    .filter((e) => e.amount < 0)
    .reduce((sum, e) => sum + Math.abs(e.amount), 0)

  const newBalance = state.balance + balanceChange
  const isGameOver = newTurn >= state.maxTurns

  return {
    ...state,
    balance: newBalance,
    totalIncome: state.totalIncome + incomeThisTurn,
    totalExpenses: state.totalExpenses + expensesThisTurn,
    deposits: updatedDeposits,
    loans: updatedLoans,
    investments: updatedInvestments,
    events: [...newEvents, ...state.events], // newest first
    turn: newTurn,
    isGameOver,
    phase: isGameOver ? "summary" : "playing",
  }
}

export function investInOpportunity(state: GameState, opportunityId: string): GameState {
  const opportunity = INVESTMENT_OPPORTUNITIES.find((item) => item.id === opportunityId)
  if (!opportunity || !state.profile) return state
  if (state.balance < opportunity.minInvestment) return state

  const investment: Investment = {
    ...opportunity,
    amount: opportunity.minInvestment,
    currentValue: opportunity.minInvestment,
    purchasedAt: state.turn,
  }

  return {
    ...state,
    balance: state.balance - opportunity.minInvestment,
    investments: [...state.investments, investment],
    events: [
      {
        id: generateId(),
        turn: state.turn,
        title: `Invested in ${opportunity.title}`,
        description: opportunity.description,
        amount: -opportunity.minInvestment,
        category: "expense",
      },
      ...state.events,
    ],
  }
}

export function resolveEvent(state: GameState, eventId: string, choiceId: string): GameState {
  const event = state.events.find((e) => e.id === eventId)
  if (!event || event.resolved || !event.decisionOptions) return state

  const choice = event.decisionOptions.find((option) => option.id === choiceId)
  if (!choice) return state

  const updatedEvents = state.events.map((e) =>
    e.id === eventId
      ? {
          ...e,
          amount: choice.impact,
          resolved: true,
        }
      : e,
  )

  return {
    ...state,
    balance: state.balance + choice.impact,
    totalIncome: state.totalIncome + Math.max(choice.impact, 0),
    totalExpenses: state.totalExpenses + Math.max(-choice.impact, 0),
    events: updatedEvents,
  }
}

export function openDeposit(state: GameState, amount: number): GameState {
  if (amount <= 0 || amount > state.balance) return state

  const deposit: Deposit = {
    id: generateId(),
    amount,
    interestRate: 0.05, // 5% annual
    openedAt: state.turn,
  }

  return {
    ...state,
    balance: state.balance - amount,
    deposits: [...state.deposits, deposit],
  }
}

export function closeDeposit(state: GameState, depositId: string): GameState {
  const deposit = state.deposits.find((d) => d.id === depositId)
  if (!deposit) return state

  return {
    ...state,
    balance: state.balance + deposit.amount,
    deposits: state.deposits.filter((d) => d.id !== depositId),
  }
}

export function takeLoan(state: GameState, principal: number): GameState {
  if (principal <= 0) return state

  const interestRate = 0.12 // 12% annual
  const monthsRemaining = state.maxTurns - state.turn
  const totalOwed = principal * (1 + (interestRate / 12) * Math.max(monthsRemaining, 1))
  const monthlyPayment = Math.ceil(totalOwed / Math.max(monthsRemaining, 1))

  const loan: Loan = {
    id: generateId(),
    principal,
    remaining: totalOwed,
    interestRate,
    monthlyPayment,
    takenAt: state.turn,
  }

  return {
    ...state,
    balance: state.balance + principal,
    loans: [...state.loans, loan],
  }
}

export function calculateScore(state: GameState): {
  score: number
  grade: string
  breakdown: { label: string; points: number; description: string }[]
} {
  const breakdown: { label: string; points: number; description: string }[] = []

  // Net worth (balance + deposits - loans)
  const totalDeposits = state.deposits.reduce((sum, d) => sum + d.amount, 0)
  const totalLoanDebt = state.loans.reduce((sum, l) => sum + l.remaining, 0)
  const netWorth = state.balance + totalDeposits - totalLoanDebt

  // Score components
  const netWorthScore = Math.min(Math.max(Math.floor(netWorth / 100), -20), 30)
  breakdown.push({
    label: "Net Worth",
    points: netWorthScore,
    description: `$${fmt(netWorth)} net worth`,
  })

  // Savings bonus
  const savingsScore = totalDeposits > 0 ? Math.min(Math.floor(totalDeposits / 200), 20) : 0
  breakdown.push({
    label: "Savings Habit",
    points: savingsScore,
    description: totalDeposits > 0 ? `$${fmt(totalDeposits)} in deposits` : "No savings deposits opened",
  })

  // Debt penalty
  const debtPenalty = totalLoanDebt > 0 ? -Math.min(Math.floor(totalLoanDebt / 150), 20) : 0
  breakdown.push({
    label: "Debt Management",
    points: debtPenalty,
    description: totalLoanDebt > 0 ? `$${fmt(totalLoanDebt)} outstanding debt` : "No outstanding debt!",
  })

  // Positive balance bonus
  const balanceBonus = state.balance > 0 ? 10 : -10
  breakdown.push({
    label: "Final Balance",
    points: balanceBonus,
    description: state.balance > 0 ? "Ended with positive balance" : "Ended in the red",
  })

  // Income vs expense ratio
  const ratio = state.totalExpenses > 0 ? state.totalIncome / state.totalExpenses : 2
  const ratioScore = ratio >= 1.5 ? 15 : ratio >= 1.2 ? 10 : ratio >= 1 ? 5 : -5
  breakdown.push({
    label: "Budget Efficiency",
    points: ratioScore,
    description: `Income/Expense ratio: ${ratio.toFixed(2)}`,
  })

  const totalScore = breakdown.reduce((sum, b) => sum + b.points, 0)
  const normalizedScore = Math.min(Math.max(totalScore, 0), 100)

  let grade: string
  if (normalizedScore >= 80) grade = "A - Financial Wizard"
  else if (normalizedScore >= 60) grade = "B - Money Savvy"
  else if (normalizedScore >= 40) grade = "C - Getting There"
  else if (normalizedScore >= 20) grade = "D - Needs Work"
  else grade = "F - Financial Danger Zone"

  return { score: normalizedScore, grade, breakdown }
}
