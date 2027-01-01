/**
 * Grupo TECkiN — Projetos em andamento e portfólio.
 */

export const PROJECT_STATUS = {
  'em-desenvolvimento': { label: 'Em desenvolvimento', tone: 'active' },
  'em-breve': { label: 'Em breve', tone: 'soon' },
  reservado: { label: 'Espaço aberto', tone: 'reserved' },
};

export const PROJECTS = [
  {
    id: 'projeto-01',
    category: 'Laboratório TECkiN',
    name: 'Primeiro projeto em construção',
    description:
      'Primeira entrega do estúdio em desenvolvimento ativo. Demonstração e stack entram aqui no lançamento.',
    technologies: [],
    emptyTechLabel: 'Stack no lançamento',
    status: 'em-desenvolvimento',
    link: '',
    featured: true,
    year: '2026',
  },
  {
    id: 'projeto-02',
    category: 'Próximo ciclo',
    name: 'Próximo lançamento',
    description:
      'Em fase de prototipação. Em breve publicamos o resumo e o link por aqui.',
    technologies: [],
    emptyTechLabel: 'Em definição',
    status: 'em-breve',
    link: '',
    featured: false,
    year: '',
  },
  {
    id: 'projeto-03',
    category: 'Sob medida',
    name: 'Seu projeto pode entrar aqui',
    description:
      'Monte um diagnóstico rápido em menos de 1 minuto e receba um caminho direto para sua ideia.',
    technologies: ['Automação', 'Sites', 'IA'],
    status: 'reservado',
    link: '',
    ctaAction: 'briefing',
    ctaLabel: 'Montar diagnóstico',
    featured: false,
    year: '',
  },
];
