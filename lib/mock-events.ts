export type EventType = "prova" | "seminario" | "trabalho" | "apresentacao"

export interface CalendarEvent {
  id: string
  day: number
  month: number
  year: number
  title: string
  type: EventType
  discipline: string
  description: string
  time?: string
}

export const mockEvents: CalendarEvent[] = [
  // Abril 2026
  {
    id: "apr-1",
    day: 24,
    month: 3,
    year: 2026,
    title: "Prova de Cálculo Diferencial",
    type: "prova",
    discipline: "Cálculo Diferencial e Integral",
    description: "Conteúdo: limites, derivadas e regras de diferenciação. Sala 101.",
    time: "19:00",
  },
  {
    id: "apr-2",
    day: 28,
    month: 3,
    year: 2026,
    title: "Entrega de Relatório de Eng. de Software",
    type: "trabalho",
    discipline: "Engenharia de Software",
    description: "Entrega do relatório do levantamento de requisitos do projeto semestral.",
    time: "23:59",
  },

  // Maio 2026
  {
    id: "may-1",
    day: 5,
    month: 4,
    year: 2026,
    title: "Prova de Engenharia de Software",
    type: "prova",
    discipline: "Engenharia de Software",
    description: "Conteúdo: UML, padrões de projeto GoF e metodologias ágeis (Scrum/Kanban). Sala 204.",
    time: "19:00",
  },
  {
    id: "may-2",
    day: 8,
    month: 4,
    year: 2026,
    title: "Entrega de Trabalho de Banco de Dados",
    type: "trabalho",
    discipline: "Banco de Dados",
    description: "Entrega do modelo relacional completo com normalização até 3FN e script SQL.",
    time: "23:59",
  },
  {
    id: "may-3",
    day: 12,
    month: 4,
    year: 2026,
    title: "Seminário de Algoritmo e Estrutura de Dados",
    type: "seminario",
    discipline: "Algoritmo e Estrutura de Dados",
    description: "Apresentação de 15 minutos sobre árvores binárias e algoritmos de busca. Grupos de 3.",
    time: "19:30",
  },
  {
    id: "may-4",
    day: 15,
    month: 4,
    year: 2026,
    title: "Apresentação de POO",
    type: "apresentacao",
    discipline: "Programação Orientada a Objetos",
    description: "Apresentação do projeto final: sistema de biblioteca implementado em Java com padrões MVC.",
    time: "20:00",
  },
  {
    id: "may-5",
    day: 15,
    month: 4,
    year: 2026,
    title: "Entrega do Diagrama de Classes",
    type: "trabalho",
    discipline: "Engenharia de Software",
    description: "Entrega do diagrama de classes UML atualizado com as correções da revisão anterior.",
    time: "23:59",
  },
  {
    id: "may-6",
    day: 20,
    month: 4,
    year: 2026,
    title: "Entrega de Projeto Integrador",
    type: "trabalho",
    discipline: "Projeto Integrador",
    description: "Entrega da 2ª etapa do projeto integrador: protótipo funcional com documentação técnica.",
    time: "23:59",
  },
  {
    id: "may-7",
    day: 22,
    month: 4,
    year: 2026,
    title: "Prova de Redes de Computadores",
    type: "prova",
    discipline: "Redes de Computadores",
    description: "Conteúdo: modelo OSI, TCP/IP, endereçamento IPv4/IPv6 e sub-redes. Laboratório 3.",
    time: "19:00",
  },
  {
    id: "may-8",
    day: 28,
    month: 4,
    year: 2026,
    title: "Defesa do TCM",
    type: "apresentacao",
    discipline: "Trabalho de Conclusão de Módulo",
    description: "Defesa presencial do TCM perante banca avaliadora. Duração: 20 min de apresentação + 10 min de arguição.",
    time: "18:30",
  },

  // Junho 2026
  {
    id: "jun-1",
    day: 3,
    month: 5,
    year: 2026,
    title: "Prova de Banco de Dados",
    type: "prova",
    discipline: "Banco de Dados",
    description: "Conteúdo: SQL avançado, procedures, triggers e transações. Sala 204.",
    time: "19:00",
  },
  {
    id: "jun-2",
    day: 10,
    month: 5,
    year: 2026,
    title: "Seminário de Sistemas Operacionais",
    type: "seminario",
    discipline: "Sistemas Operacionais",
    description: "Seminário sobre gerenciamento de processos e escalonamento de CPU. Grupos de 4 alunos.",
    time: "19:30",
  },
]
