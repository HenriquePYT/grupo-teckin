/**
 * Grupo TECkiN — colaboradores.
 *
 * COMO EDITAR
 * - name, role e bio: textos exibidos no cartão.
 * - photo: caminho de uma imagem 4:5 (ex.: 'assets/equipe/ryan-mendanha.jpg').
 *          Deixe '' (vazio) para exibir o retrato tipográfico com as iniciais.
 * - photoAlt: descrição da foto para leitores de tela.
 * - accent: 'cyan' | 'soft' | 'outline' — variação do marcador quadrado no retrato.
 * - links: lista de { label, url, icon }. Ícones disponíveis: instagram, linkedin,
 *          github, mail, link. Deixe [] para exibir "Perfil e redes em breve".
 */
export const TEAM = [
  {
    id: 'ryan-mendanha',
    name: 'Ryan Mendanha',
    role: 'Automação de processos',
    bio: 'Transforma tarefas repetitivas em fluxos que rodam sozinhos e liberam tempo para o que importa.',
    initials: 'RM',
    photo: '',
    photoAlt: 'Retrato de Ryan Mendanha',
    accent: 'cyan',
    links: [],
  },
  {
    id: 'henrique-antonio',
    name: 'Henrique Antonio',
    role: 'Desenvolvimento web',
    bio: 'Constrói sites rápidos, acessíveis e bem resolvidos — do primeiro rascunho até a publicação.',
    initials: 'HA',
    photo: '',
    photoAlt: 'Retrato de Henrique Antonio',
    accent: 'outline',
    links: [],
  },
  {
    id: 'samuel-silva',
    name: 'Samuel Silva',
    role: 'Inteligência artificial',
    bio: 'Leva modelos de linguagem para dentro de processos reais, com foco em utilidade e não em hype.',
    initials: 'SS',
    photo: '',
    photoAlt: 'Retrato de Samuel Silva',
    accent: 'soft',
    links: [],
  },
];
