"use client"

import { PROFILES, fmt, type ProfileType } from "@/lib/game-engine"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GraduationCap, Briefcase, DollarSign, Home, UtensilsCrossed, Laptop, Rocket, Heart, Armchair } from "lucide-react"

const DIFFICULTY: Record<ProfileType, string> = {
  student: "Easy",
  specialist: "Easy",
  freelancer: "Medium",
  entrepreneur: "Hard",
  "single-parent": "Hard",
  retiree: "Medium",
}

interface ProfileSelectionProps {
  onSelect: (profile: ProfileType) => void
}

export function ProfileSelection({ onSelect }: ProfileSelectionProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-10">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-10 rounded-3xl border border-slate-200/70 bg-white/80 px-8 py-8 shadow-sm backdrop-blur-xl sm:px-12">
          <div className="text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.32em] text-emerald-700">
              Financial Literacy Simulator
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Choose your role and test your financial skills over 12 months
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Start with one of six realistic life situations, then manage income, expenses and savings through a full year.
            </p>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ProfileCard
            profileType="student"
            icon={<GraduationCap className="h-6 w-6" />}
            onSelect={onSelect}
          />
          <ProfileCard
            profileType="specialist"
            icon={<Briefcase className="h-6 w-6" />}
            onSelect={onSelect}
          />
          <ProfileCard
            profileType="freelancer"
            icon={<Laptop className="h-6 w-6" />}
            onSelect={onSelect}
          />
          <ProfileCard
            profileType="entrepreneur"
            icon={<Rocket className="h-6 w-6" />}
            onSelect={onSelect}
          />
          <ProfileCard
            profileType="single-parent"
            icon={<Heart className="h-6 w-6" />}
            onSelect={onSelect}
          />
          <ProfileCard
            profileType="retiree"
            icon={<Armchair className="h-6 w-6" />}
            onSelect={onSelect}
          />
        </div>
      </div>
    </div>
  )
}

function ProfileCard({
  profileType,
  icon,
  onSelect,
}: {
  profileType: ProfileType
  icon: React.ReactNode
  onSelect: (profile: ProfileType) => void
}) {
  const profile = PROFILES[profileType]
  const difficulty = DIFFICULTY[profileType]

  return (
    <Card className="group relative overflow-hidden border border-slate-200/80 bg-white/90 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl">
      <div className="absolute right-4 top-4 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-600 shadow-sm">
        {difficulty}
      </div>
      <CardContent className="space-y-6 px-6 py-7">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-700 shadow-sm">
              {icon}
            </div>
            <div>
              <CardTitle className="text-xl font-semibold text-slate-900">
                {profile.label}
              </CardTitle>
              <CardDescription className="mt-1 text-sm text-slate-500">
                {profile.description}
              </CardDescription>
            </div>
          </div>
        </div>

        <div className="space-y-3 rounded-3xl bg-slate-50 p-4">
          <StatRow label="Starting Balance" value={`$${fmt(profile.initialBalance)}`} valueClass="text-slate-900" />
          <StatRow label="Monthly Income" value={`$${fmt(profile.monthlySalary)}`} valueClass="text-emerald-700" />
          <StatRow label="Monthly Rent" value={`-$${fmt(profile.monthlyRent)}`} valueClass="text-slate-600" />
          <StatRow label="Food Budget" value={`-$${fmt(profile.monthlyFood)}`} valueClass="text-slate-600" />
        </div>

        <Button className="w-full" size="lg" onClick={() => onSelect(profileType)}>
          Choose {profile.label}
        </Button>
      </CardContent>
    </Card>
  )
}

function StatRow({
  label,
  value,
  valueClass,
}: {
  label: string
  value: string
  valueClass: string
}) {
  return (
    <div className="flex items-center justify-between text-sm text-slate-600">
      <span>{label}</span>
      <span className={`font-semibold ${valueClass}`}>{value}</span>
    </div>
  )
}
