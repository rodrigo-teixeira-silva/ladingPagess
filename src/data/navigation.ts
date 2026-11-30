export const navigation = [
  { label: "Início", href: "/" },
  { label: "Concursos", href: "/artigos" },
  { label: "Sala de Estudos", href: "/simulados" },
  { label: "Sala de Redação", href: "/aulas-basicas" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contato", href: "/contato" },
];
export const publicPages: Record<
  string,
  { title: string; description: string }
> = {
  artigos: {
    title: "Concursos",
    description:
      "Um espaço para aprofundar seus estudos em gramática, interpretação de textos, redação e literatura. Os primeiros artigos serão disponibilizados em breve.",
  },
  simulados: {
    title: "Sala de Estudos",
    description:
      "Pratique seus conhecimentos e acompanhe sua preparação. Os simulados serão disponibilizados em breve.",
  },
  "aulas-basicas": {
    title: "Sala de Redação",
    description:
      "Comece pelos fundamentos da língua portuguesa. As aulas gratuitas serão disponibilizadas em breve.",
  },
  sobre: {
    title: "Sobre o professor",
    description:
      "Edson Botelho Jr. — Linguagens e Redação. Um portal dedicado ao estudo de português para concursos, ENEM e vestibulares. Em breve, conheça mais sobre o professor e sua proposta de ensino.",
  },
  contato: {
    title: "Vamos conversar",
    description:
      "Os canais oficiais de contato serão disponibilizados em breve. Enquanto isso, explore os cursos e os espaços de estudo do portal.",
  },
};
