/**
 * Grupo TECkiN — configurações gerais do site.
 * Edite este arquivo para atualizar contato, WhatsApp, navegação e redes sociais.
 */

export const SITE = {
  name: 'Grupo TECkiN',
  tagline: 'Automação, sites e IA sob medida.',

  /**
   * URL pública do site (atualize ao apontar domínio próprio).
   */
  siteUrl: 'https://henriquepyt.github.io/grupo-teckin/',

  /**
   * ⚠️ SUBSTITUA pelo e-mail oficial do grupo antes de publicar.
   * Todos os botões de contato, o rodapé e o Diagnóstico Rápido usam este endereço.
   */
  contactEmail: 'contato@grupoteckin.com.br',
  contactSubject: 'Diagnóstico — Grupo TECkiN',

  /**
   * Opcional: preencha no formato DDI + DDD + número (somente dígitos, ex.: '5511999999999')
   * para ativar automaticamente o botão "Enviar no WhatsApp" no Diagnóstico Rápido.
   */
  whatsapp: '',

  nav: [
    { id: 'a-ideia', label: 'A Ideia' },
    { id: 'colaboradores', label: 'Equipe' },
    { id: 'projetos', label: 'Projetos' },
    { id: 'duvidas', label: 'Dúvidas' },
  ],
};

/**
 * Opções do Montador de Diagnóstico / Briefing Rápido.
 */
export const BRIEFING_OPTIONS = {
  fronts: [
    'Automação de processos',
    'Site de alta performance',
    'Solução de IA',
    'Quero avaliar junto',
  ],
  goals: [
    'Eliminar tarefas manuais em planilhas e relatórios',
    'Criar ou renovar um site rápido e bem estruturado',
    'Automatizar triagem, atendimento ou documentos com IA',
    'Integrar ferramentas que já usamos (CRM, WhatsApp, APIs)',
  ],
};

/**
 * Redes sociais oficiais do Grupo TECkiN (URLs limpas, sem parâmetros de rastreio).
 * Para adicionar outra, inclua um objeto com icon: 'tiktok' | 'youtube' | 'instagram'.
 */
export const SOCIALS = [
  {
    id: 'tiktok',
    name: 'TikTok',
    meta: '@techkinn · bastidores e demos',
    url: 'https://www.tiktok.com/@techkinn',
    icon: 'tiktok',
    actionLabel: 'Abrir o TikTok do Grupo TECkiN em nova aba',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    meta: 'Shorts · demonstrações práticas',
    url: 'https://youtube.com/shorts/UwT8q-6qnMw',
    icon: 'youtube',
    actionLabel: 'Abrir o YouTube Shorts do Grupo TECkiN em nova aba',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    meta: 'Reels · novidades do estúdio',
    url: 'https://www.instagram.com/reel/DhLmYQduFUl/',
    icon: 'instagram',
    actionLabel: 'Abrir o Instagram do Grupo TECkiN em nova aba',
  },
];
