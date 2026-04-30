# ADS Hub MVP — Design Spec

**Data:** 2026-04-30  
**Projeto:** Hub de prazos acadêmicos para alunos de ADS do IFPI  
**Escopo:** Puramente visual (sem backend, sem integração real com Telegram)

---

## Objetivo

Duas páginas estáticas que demonstram o produto: uma landing page explicando a proposta e uma página de calendário com dados mockados.

---

## Stack

- Next.js 16.2.4 — App Router
- React 19.2.4
- ShadCN (style: radix-nova) + Tailwind CSS v4
- Lucide React (todos os ícones)
- TypeScript strict

---

## Paleta de Cores

| Token         | Valor         | Uso                          |
|---------------|---------------|------------------------------|
| Verde primário | `#10B981`    | CTAs, chips de prova         |
| Azul secundário| `#3B82F6`   | Chips de seminário/trabalho  |
| Fundo escuro   | `#0A0A0A`   | Landing page background      |
| Fundo claro    | `#F9FAFB`   | Calendário background        |
| Verde escuro   | `#064E3B`   | Hover states, gradientes     |

---

## Página 1 — Landing Page (`/`)

### Layout

Fundo escuro (`#0A0A0A`) com partículas animadas via `<canvas>` nativo (sem bibliotecas externas). Partículas em verde e azul, movendo-se lentamente com linhas de conexão.

### Seções

**Hero**
- Logo/ícone: `GraduationCap` (Lucide)
- Título: "ADS Hub"
- Subtítulo: "Nunca mais perca um prazo. Centralize todas as entregas do seu curso em um só lugar."
- Botão primário: "Inscrever no Telegram" com ícone `Send` (Lucide) — não navega para lugar nenhum (`href="#"`)
- Botão secundário: "Ver Calendário" com ícone `CalendarDays` — navega para `/calendario`

**Features (3 ShadCN Cards)**
1. `Bell` — "Alertas Automáticos" — Receba notificações 24h antes de cada entrega via Telegram
2. `BookOpen` — "Materiais Centralizados" — Links diretos para os materiais de cada disciplina
3. `CalendarDays` — "Cronograma por Disciplina" — Visualize todos os prazos organizados em um calendário

**Como Funciona (3 passos)**
- Passo 1 `UserPlus`: Representante cadastra os prazos
- Passo 2 `Bell`: Sistema agenda os alertas
- Passo 3 `Send`: Alunos recebem no Telegram

**Footer**
- "ADS Hub © 2026 — IFPI"
- Ícone `GraduationCap`

---

## Página 2 — Calendário (`/calendario`)

### Layout

Fundo claro. Header fixo com logo + link de volta para a landing. Seletor de mês com setas. Grid semanal 7 colunas.

### Componentes ShadCN utilizados
- `Button` — navegação de mês e ações
- `Badge` — chips de evento dentro dos dias
- `Dialog` — modal ao clicar em um dia com eventos
- `Card` — container do grid do calendário

### Dados Mockados (Maio 2026)

| Dia | Evento                                         | Tipo      | Cor   |
|-----|------------------------------------------------|-----------|-------|
| 5   | Prova de Engenharia de Software               | Prova     | Verde |
| 8   | Entrega de Trabalho de Banco de Dados         | Trabalho  | Azul  |
| 12  | Seminário de Algoritmo e Estrutura de Dados   | Seminário | Azul  |
| 15  | Apresentação de POO                           | Apresentação | Verde |
| 20  | Entrega de Projeto Integrador                 | Trabalho  | Azul  |
| 22  | Prova de Redes de Computadores                | Prova     | Verde |
| 28  | Defesa de Trabalho de Conclusão de Módulo     | Apresentação | Verde |

### Comportamento do Modal (Dialog)

Ao clicar em qualquer dia que tenha eventos:
- Abre `Dialog` do ShadCN
- Header: "Dia DD de Mês de YYYY"
- Lista de eventos do dia com:
  - Ícone por tipo: `FileText` (prova), `Presentation` (seminário/apresentação), `ClipboardList` (trabalho)
  - Nome do evento
  - Badge colorido com o tipo
  - Texto: "Notificação via Telegram 24h antes"

Dias sem eventos: clique não abre modal.

---

## Estrutura de Arquivos

```
app/
  page.tsx                  ← Landing page
  calendario/
    page.tsx                ← Página de calendário
  globals.css               ← Já existe, adicionar variáveis de cor
components/
  landing/
    ParticleBackground.tsx  ← Canvas de partículas (client component)
    HeroSection.tsx
    FeaturesSection.tsx
    HowItWorksSection.tsx
    Footer.tsx
  calendario/
    CalendarGrid.tsx        ← Grid do calendário
    CalendarHeader.tsx      ← Navegação de mês
    EventModal.tsx          ← Dialog com detalhes do dia
  ui/                       ← ShadCN (já existe: button.tsx)
lib/
  mock-events.ts            ← Dados mockados de eventos
```

---

## Restrições

- Zero lógica de backend
- Zero chamadas de API
- Partículas via canvas nativo (sem tsparticles ou similar)
- Todos os ícones via `lucide-react`
- Componentes ShadCN via `bunx shadcn add <component>`
