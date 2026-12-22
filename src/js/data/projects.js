/**
 * Grupo TECkiN — Projetos futuros.
 *
 * COMO ADICIONAR UM PROJETO REAL
 * 1. Preencha um objeto (ou crie um novo) com:
 *    {
 *      id: 'nome-curto',
 *      name: 'Nome do projeto',
 *      description: 'O que o projeto faz, em uma ou duas frases.',
 *      technologies: ['React', 'Node.js', 'OpenAI'],
 *      status: 'em-desenvolvimento' | 'em-breve' | 'reservado',
 *      link: 'https://...' (ou '' enquanto não houver link público),
 *      featured: true (opcional — destaca o cartão em escuro, ocupando 7 colunas),
 *      year: '2026' (opcional),
 *    }
 * 2. O cartão é renderizado automaticamente pelo módulo render.js.
 *
 * LAYOUT: o cartão com featured: true ocupa 7 colunas; o segundo item ocupa 5
 * colunas (fechando a primeira linha); demais itens ocupam 4 colunas cada;
 * status 'reservado' ocupa a linha inteira como um slot tracejado.
 */

export const PROJECT_STATUS = {
  'em-desenvolvimento': { label: 'Em desenvolvimento', tone: 'active' },
  'em-breve': { label: 'Em breve', tone: 'soon' },
  reservado: { label: 'Espaço reservado', tone: 'reserved' },
};

export const PROJECTS = [
  {
    id: 'projeto-01',
    name: 'Projeto em desenvolvimento',
    description:
      'Nome, escopo e tecnologias serão revelados assim que a primeira versão estiver pronta. Estamos construindo.',
    technologies: [],
    status: 'em-desenvolvimento',
    link: '',
    featured: true,
    year: '',
  },
  {
    id: 'projeto-02',
    name: 'Próximo lançamento',
    description:
      'Um novo projeto está em fase de planejamento. Em breve, todos os detalhes por aqui.',
    technologies: [],
    status: 'em-breve',
    link: '',
    featured: false,
    year: '',
  },
  {
    id: 'projeto-03',
    name: 'Espaço reservado para projeto',
    description:
      'Slot livre para a próxima ideia sair do papel: nome, descrição, tecnologias e link entram aqui.',
    technologies: [],
    status: 'reservado',
    link: '',
    featured: false,
    year: '',
  },
];
