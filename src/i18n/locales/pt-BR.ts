import type { MessageSchema } from './zh-CN'

/** Português (Brasil). Typed by zh-CN so that a missing or misspelled key fails type-check. */
const messages: MessageSchema = {
  nav: {
    home: 'Início',
    bonuses: 'Bônus',
    share: 'Compartilhar',
    deposit: 'Depósito',
    profile: 'Perfil',
  },
  common: {
    placeholderHint: 'Conteúdo em breve',
  },
  shell: {
    theme: 'Tema',
    language: 'Idioma',
    pageLayout: 'Layout da página',
    layoutSection: 'Componentes comuns',
    homeSection: 'Módulos da página inicial',
    homeEmpty: 'A página inicial ainda não tem módulos',
    variant: 'Estilo',
    variantN: 'Estilo {n}',
    moveUp: 'Mover para cima',
    moveDown: 'Mover para baixo',
  },
  home: {
    modules: {
      promo: 'Carrossel promocional',
      notice: 'Avisos e busca',
      quickActions: 'Atalhos',
      jackpot: 'Jackpot',
      categoryNav: 'Categorias',
      gamesHot: 'Jogos populares',
      gamesPg: 'Jogos PG',
      gamesTada: 'Jogos TaDa',
      ranking: 'Ranking',
      footer: 'Rodapé',
    },
  },
  theme: {
    names: {
      'olive-green': 'Verde Oliva',
      'deep-sea-teal': 'Verde-azulado Profundo',
      'supreme-green': 'Verde Supremo',
    },
  },
  widgets: {
    'module-placeholder': {
      name: 'Espaço reservado',
      variants: {
        1: 'Contorno tracejado',
        2: 'Cartão sólido',
      },
    },
    'tab-bar': {
      name: 'Barra de navegação',
      variants: {
        1: 'Central elevada',
        2: 'Plana',
      },
    },
  },
}

export default messages
