"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  BookOpen,
  Users,
  FileText,
  Monitor,
  Bell,
  ArrowLeft,
  Send,
  MessageCircle,
  BookMarked,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { mockEvents, type CalendarEvent, type EventType } from "@/lib/mock-events"

const MONTH_NAMES = [
  "Janeiro","Fevereiro","Março","Abril","Maio","Junho",
  "Julho","Agosto","Setembro","Outubro","Novembro","Dezembro",
]

const DAY_NAMES = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"]

type EventConfig = {
  label: string
  chipBg: string
  chipText: string
  iconBg: string
  iconColor: string
  badgeClass: string
  icon: typeof BookOpen
}

const EVENT_CONFIG: Record<EventType, EventConfig> = {
  prova: {
    label: "Prova",
    chipBg: "bg-emerald-100",
    chipText: "text-emerald-800",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
    icon: BookOpen,
  },
  apresentacao: {
    label: "Apresentação",
    chipBg: "bg-emerald-100",
    chipText: "text-emerald-800",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
    icon: Monitor,
  },
  seminario: {
    label: "Seminário",
    chipBg: "bg-blue-100",
    chipText: "text-blue-800",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
    icon: Users,
  },
  trabalho: {
    label: "Trabalho",
    chipBg: "bg-blue-100",
    chipText: "text-blue-800",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
    icon: FileText,
  },
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay()
}

export default function CalendarioPage() {
  const today = new Date()
  const [currentMonth, setCurrentMonth] = useState(4) // May 2026
  const [currentYear, setCurrentYear] = useState(2026)
  const [selectedDay, setSelectedDay] = useState<number | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const daysInMonth = getDaysInMonth(currentYear, currentMonth)
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth)

  const goToPrev = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear((y) => y - 1) }
    else setCurrentMonth((m) => m - 1)
  }

  const goToNext = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear((y) => y + 1) }
    else setCurrentMonth((m) => m + 1)
  }

  const getEventsForDay = (day: number): CalendarEvent[] =>
    mockEvents.filter(
      (e) => e.day === day && e.month === currentMonth && e.year === currentYear
    )

  const handleDayClick = (day: number) => {
    const events = getEventsForDay(day)
    if (events.length === 0) return
    setSelectedDay(day)
    setIsModalOpen(true)
  }

  const isToday = (day: number) =>
    day === today.getDate() &&
    currentMonth === today.getMonth() &&
    currentYear === today.getFullYear()

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]
  while (cells.length % 7 !== 0) cells.push(null)

  const selectedDayEvents = selectedDay ? getEventsForDay(selectedDay) : []

  return (
    <div
      className="min-h-screen bg-[#F0FDF9] text-gray-900"
      style={{ fontFamily: "var(--font-outfit)" }}
    >
      {/* Header */}
      <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center justify-center size-8 rounded-lg hover:bg-gray-100 transition-colors text-gray-400 hover:text-emerald-600"
              aria-label="Voltar"
            >
              <ArrowLeft className="size-4" />
            </Link>
            <div className="flex items-center gap-2">
              <div className="size-8 rounded-lg bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center shadow-sm">
                <GraduationCap className="size-5 text-white" />
              </div>
              <span
                className="font-bold text-gray-900 hidden sm:block"
                style={{ fontFamily: "var(--font-syne)" }}
              >
                ADS Hub
              </span>
            </div>
          </div>

          {/* Month nav */}
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" onClick={goToPrev} aria-label="Mês anterior">
              <ChevronLeft className="size-4" />
            </Button>
            <span
              className="font-semibold text-gray-900 px-2 min-w-[155px] text-center text-sm sm:text-base"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              {MONTH_NAMES[currentMonth]} {currentYear}
            </span>
            <Button variant="ghost" size="icon" onClick={goToNext} aria-label="Próximo mês">
              <ChevronRight className="size-4" />
            </Button>
          </div>

          {/* CTA */}
          <div className="hidden sm:flex gap-2">
            <Button
              size="sm"
              className="gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-white rounded-lg shadow-sm"
            >
              <Send className="size-3.5" />
              Telegram
            </Button>
            <Button
              size="sm"
              className="gap-1.5 bg-blue-500 hover:bg-blue-400 text-white rounded-lg shadow-sm"
            >
              <MessageCircle className="size-3.5" />
              WhatsApp
            </Button>
          </div>
        </div>
      </header>

      {/* Calendar */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Day headers */}
        <div className="grid grid-cols-7 mb-1">
          {DAY_NAMES.map((d) => (
            <div
              key={d}
              className="text-center text-[11px] font-semibold text-gray-400 uppercase tracking-widest py-2"
            >
              {d}
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-7 gap-1.5">
          {cells.map((day, idx) => {
            if (!day) {
              return (
                <div
                  key={`empty-${idx}`}
                  className="rounded-xl min-h-[80px] sm:min-h-[110px]"
                />
              )
            }

            const events = getEventsForDay(day)
            const hasEvents = events.length > 0
            const today_ = isToday(day)

            return (
              <div
                key={`day-${day}`}
                onClick={() => handleDayClick(day)}
                className={[
                  "rounded-xl min-h-[80px] sm:min-h-[110px] p-1.5 sm:p-2 flex flex-col transition-all duration-150",
                  today_
                    ? "ring-2 ring-emerald-500 bg-emerald-50/80"
                    : "bg-white shadow-sm",
                  hasEvents
                    ? "cursor-pointer hover:shadow-md hover:-translate-y-0.5"
                    : "",
                ].join(" ")}
              >
                <span
                  className={[
                    "text-xs sm:text-sm font-semibold w-6 h-6 flex items-center justify-center rounded-full self-start",
                    today_
                      ? "bg-emerald-500 text-white"
                      : "text-gray-700",
                  ].join(" ")}
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  {day}
                </span>

                <div className="mt-1 flex flex-col gap-0.5 flex-1">
                  {events.slice(0, 2).map((ev) => {
                    const cfg = EVENT_CONFIG[ev.type]
                    return (
                      <span
                        key={ev.id}
                        className={`hidden sm:block text-[10px] leading-tight font-medium rounded-md px-1.5 py-0.5 truncate ${cfg.chipBg} ${cfg.chipText}`}
                      >
                        {ev.title}
                      </span>
                    )
                  })}
                  {/* Mobile: just colored dot(s) */}
                  {hasEvents && (
                    <div className="sm:hidden flex flex-wrap gap-0.5 mt-1">
                      {events.slice(0, 3).map((ev) => {
                        const cfg = EVENT_CONFIG[ev.type]
                        return (
                          <div
                            key={ev.id}
                            className={`size-1.5 rounded-full ${ev.type === "prova" || ev.type === "apresentacao" ? "bg-emerald-500" : "bg-blue-500"}`}
                          />
                        )
                      })}
                    </div>
                  )}
                  {events.length > 2 && (
                    <span className="hidden sm:block text-[10px] text-gray-400 font-medium px-1.5">
                      +{events.length - 2} mais
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 flex flex-wrap gap-4 justify-center">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-emerald-500" />
            <span className="text-xs text-gray-500">Prova / Apresentação</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-blue-500" />
            <span className="text-xs text-gray-500">Seminário / Trabalho</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-3 rounded-sm border-2 border-emerald-500 bg-emerald-50" />
            <span className="text-xs text-gray-500">Hoje</span>
          </div>
        </div>
      </main>

      {/* Event Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle
              className="text-lg font-bold"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              {selectedDay} de {MONTH_NAMES[currentMonth]} de {currentYear}
            </DialogTitle>
            <p className="text-xs text-gray-400 mt-0.5">
              {selectedDayEvents.length}{" "}
              {selectedDayEvents.length === 1 ? "evento" : "eventos"} neste dia
            </p>
          </DialogHeader>

          <div className="flex flex-col gap-3 mt-1">
            {selectedDayEvents.map((ev) => {
              const cfg = EVENT_CONFIG[ev.type]
              const Icon = cfg.icon
              return (
                <div
                  key={ev.id}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-gray-50 border border-gray-100"
                >
                  <div
                    className={`size-9 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.iconBg}`}
                  >
                    <Icon className={`size-[18px] ${cfg.iconColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2 flex-wrap">
                      <span
                        className="font-semibold text-sm text-gray-900 leading-tight"
                        style={{ fontFamily: "var(--font-syne)" }}
                      >
                        {ev.title}
                      </span>
                      <Badge
                        className={`text-[10px] border px-1.5 h-4 ${cfg.badgeClass}`}
                        variant="outline"
                      >
                        {cfg.label}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5 font-medium">{ev.discipline}</p>
                    <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">{ev.description}</p>
                    {ev.time && (
                      <div className="flex items-center gap-1 mt-2">
                        <span className="text-xs font-semibold text-emerald-600">
                          ⏰ {ev.time}
                        </span>
                      </div>
                    )}
                    <button
                      className="mt-3 w-full flex items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors"
                      style={{ fontFamily: "var(--font-syne)" }}
                    >
                      <BookMarked className="size-4" />
                      Materiais Relacionados
                    </button>
                    <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-gray-200">
                      <Bell className="size-3 text-blue-500" />
                      <span className="text-[10px] text-blue-600 font-medium">
                        Notificação via Telegram ou WhatsApp 24h antes
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
