import Link from "next/link"
import {
  GraduationCap,
  Bell,
  BookOpen,
  CalendarDays,
  Send,
  MessageCircle,
  UserPlus,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import ParticleBackground from "@/components/landing/ParticleBackground"

const features = [
  {
    icon: Bell,
    title: "Alertas Automáticos",
    description:
      "Notificações via Telegram ou WhatsApp 24h antes de cada entrega. Sem estresse, sem surpresas.",
    accent: "emerald",
  },
  {
    icon: BookOpen,
    title: "Materiais Centralizados",
    description:
      "Links diretos para os materiais de cada disciplina, tudo organizado e acessível em um clique.",
    accent: "blue",
  },
  {
    icon: CalendarDays,
    title: "Calendário por Disciplina",
    description:
      "Visualize provas, seminários e entregas organizados em um calendário intuitivo por matéria.",
    accent: "emerald",
  },
]

const steps = [
  {
    icon: UserPlus,
    title: "Representante cadastra",
    description:
      "O representante de turma adiciona prazos, provas e materiais direto no sistema.",
  },
  {
    icon: Bell,
    title: "Sistema agenda alertas",
    description:
      "O hub agenda automaticamente notificações para 24h antes de cada entrega.",
  },
  {
    icon: Send,
    title: "Alunos recebem o alerta",
    description:
      "Cada aluno escolhe receber pelo Telegram ou WhatsApp — o alerta chega na hora certa, no canal preferido.",
  },
]

export default function Home() {
  return (
    <div
      className="relative min-h-screen bg-[#050A0E] text-white overflow-hidden"
      style={{ fontFamily: "var(--font-outfit)" }}
    >
      <ParticleBackground />

      {/* Grid overlay */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow blobs */}
      <div className="fixed top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-0 right-[-100px] w-[400px] h-[400px] rounded-full bg-blue-500/10 blur-[100px] pointer-events-none z-0" />

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="border-b border-white/5 backdrop-blur-sm sticky top-0 z-20">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="size-8 rounded-lg bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <GraduationCap className="size-5 text-white" />
              </div>
              <span
                className="font-bold text-white text-lg tracking-tight"
                style={{ fontFamily: "var(--font-syne)" }}
              >
                ADS Hub
              </span>
            </div>
            <Link href="/calendario">
              <Button
                size="sm"
                className="border border-white/20 bg-white/5 hover:bg-white/10 text-white font-medium gap-1 rounded-lg backdrop-blur-sm"
              >
                Calendário
                <ChevronRight className="size-3.5" />
              </Button>
            </Link>
          </div>
        </header>

        {/* Hero */}
        <section className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-24 pb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/8 px-4 py-1.5 text-sm text-emerald-400 mb-10">
            <div className="size-2 rounded-full bg-emerald-400 animate-pulse" />
            MVP · IFPI — Curso de Análise e Desenvolvimento de Sistemas
          </div>

          <h1
            className="font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[1.08] tracking-tight mb-6 max-w-3xl"
            style={{ fontFamily: "var(--font-syne)" }}
          >
            Nunca mais
            <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-400 bg-clip-text text-transparent">
              perca um prazo.
            </span>
          </h1>

          <p className="text-gray-400 text-lg sm:text-xl max-w-xl leading-relaxed mb-10">
            Centralize todas as entregas, provas e seminários do seu curso em
            um único lugar e receba alertas automáticos via Telegram ou WhatsApp.
          </p>

          <div className="flex flex-col items-center gap-4">
            <p className="text-xs text-gray-500 uppercase tracking-widest font-medium">
              Inscrever e receber alertas via
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                className="bg-emerald-500 hover:bg-emerald-400 text-white font-semibold gap-2 rounded-xl px-7 h-12 text-base shadow-lg shadow-emerald-500/25 transition-all hover:-translate-y-0.5"
              >
                <Send className="size-4" />
                Telegram
              </Button>
              <Button
                size="lg"
                className="bg-blue-500 hover:bg-blue-400 text-white font-semibold gap-2 rounded-xl px-7 h-12 text-base shadow-lg shadow-blue-500/25 transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="size-4" />
                WhatsApp
              </Button>
            </div>
            <Link href="/calendario" className="mt-2">
              <Button
                size="lg"
                className="border border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold gap-2 rounded-xl px-7 h-12 text-base transition-all hover:-translate-y-0.5 backdrop-blur-sm"
              >
                <CalendarDays className="size-4" />
                Ver Calendário
              </Button>
            </Link>
          </div>

          {/* Stat chips */}
          <div className="flex flex-wrap justify-center gap-3 mt-14">
            {[
              { label: "Alertas via Telegram ou WhatsApp", value: "24h antes" },
              { label: "Disciplinas", value: "Todas em 1 lugar" },
              { label: "Acesso", value: "Gratuito" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/8 bg-white/[0.03] px-5 py-3 text-center"
              >
                <div
                  className="text-base font-bold text-emerald-400"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="max-w-6xl mx-auto w-full px-6 pb-24">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {features.map((feat) => (
              <div
                key={feat.title}
                className={`rounded-2xl border border-white/8 bg-white/[0.025] backdrop-blur-sm p-6 hover:bg-white/[0.05] transition-all group`}
              >
                <div
                  className={`size-10 rounded-xl flex items-center justify-center mb-4 ${
                    feat.accent === "emerald"
                      ? "bg-emerald-500/15"
                      : "bg-blue-500/15"
                  }`}
                >
                  <feat.icon
                    className={`size-5 ${
                      feat.accent === "emerald"
                        ? "text-emerald-400"
                        : "text-blue-400"
                    }`}
                  />
                </div>
                <h3
                  className="font-semibold text-white text-base mb-2"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  {feat.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="max-w-6xl mx-auto w-full px-6 pb-32">
          <h2
            className="font-bold text-3xl sm:text-4xl text-center mb-3"
            style={{ fontFamily: "var(--font-syne)" }}
          >
            Como funciona
          </h2>
          <p className="text-gray-500 text-center mb-16 text-base">
            Simples como deve ser.
          </p>

          <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6">
            {/* Connector line (desktop) */}
            <div className="hidden sm:block absolute top-8 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px bg-gradient-to-r from-emerald-500/30 via-blue-500/30 to-emerald-500/30" />

            {steps.map((step, i) => (
              <div key={step.title} className="flex flex-col items-center text-center relative">
                <div className="relative mb-6 z-10">
                  <div className="size-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 border border-white/10 flex items-center justify-center backdrop-blur-sm">
                    <step.icon className="size-7 text-emerald-400" />
                  </div>
                  <div
                    className="absolute -top-2.5 -right-2.5 font-bold text-xs text-white bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full w-6 h-6 flex items-center justify-center shadow-md"
                    style={{ fontFamily: "var(--font-syne)" }}
                  >
                    {i + 1}
                  </div>
                </div>
                <h3
                  className="font-semibold text-white text-base mb-2"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  {step.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed max-w-[220px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/5 py-8 mt-auto">
          <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <GraduationCap className="size-4 text-emerald-500" />
              <span className="text-gray-500 text-sm">ADS Hub · IFPI · 2026</span>
            </div>
            <p className="text-gray-600 text-xs">
              MVP de validação — Curso de Análise e Desenvolvimento de Sistemas
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}
