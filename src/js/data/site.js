/**
 * Grupo TECkiN — configurações gerais do site.
 * Edite este arquivo para atualizar contato, navegação e redes sociais.
 */

export const SITE = {
  name: 'Grupo TECkiN',
  tagline: 'Automação, sites e IA sob medida.',

  /**
   * ⚠️ SUBSTITUA pelo e-mail oficial do grupo antes de publicar.
   * Todos os botões "Falar com a gente" e o link do rodapé usam este endereço.
   */
  contactEmail: 'contato@grupoteckin.com.br',
  contactSubject: 'Projeto — Grupo TECkiN',

  nav: [
    { id: 'a-ideia', label: 'A Ideia' },
    { id: 'colaboradores', label: 'Colaboradores' },
    { id: 'projetos', label: 'Projetos' },
    { id: 'redes-sociais', label: 'Redes Sociais' },
  ],
};

/**
 * Frentes de atuação exibidas no índice do hero.
 * A ordem aqui define a ordem na tela.
 */
export const HERO_INDEX = [
  { num: '01', label: 'Automação', note: 'Processos que rodam sozinhos' },
  { num: '02', label: 'Sites', note: 'Rápidos de verdade' },
  { num: '03', label: 'IA', note: 'Aplicada ao que importa' },
];

/**
 * Redes sociais oficiais do Grupo TECkiN.
 * Para adicionar outra, inclua um objeto com icon: 'tiktok' | 'youtube' | 'instagram'.
 */
export const SOCIALS = [
  {
    id: 'tiktok',
    name: 'TikTok',
    meta: '@techkinn',
    url: 'https://www.tiktok.com/@techkinn',
    icon: 'tiktok',
    actionLabel: 'Abrir o TikTok do Grupo TECkiN em nova aba',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    meta: 'Short oficial',
    url: 'https://youtube.com/shorts/UwT8q-6qnMw?si=oUx5qXCUlpEEUTg6',
    icon: 'youtube',
    actionLabel: 'Abrir o YouTube Shorts do Grupo TECkiN em nova aba',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    meta: 'Reel oficial',
    url: 'https://www.instagram.com/reel/DhLmYQduFUl/?utm_source=ig_web_copy_link&bqrl=NTc4MTIwNjQ2YQ==',
    icon: 'instagram',
    actionLabel: 'Abrir o Instagram do Grupo TECkiN em nova aba',
  },
];
