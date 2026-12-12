import type { MessageSchema } from './zh-CN'

/** Português (Brasil). Typed by zh-CN so that a missing or misspelled key fails type-check. */
const messages: MessageSchema = {
  brand: {
    name: 'Penguin',
    tagline: 'Games',
  },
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
    session: 'Estado de login',
    loggedIn: 'Conectado',
    loggedOut: 'Desconectado',
    categoryNav: 'Navegação por categorias',
    providerCategories: 'Categorias de provedores',
    gameCategories: 'Categorias de jogos',
    themeSchemes: {
      dark: 'Temas escuros',
      light: 'Temas claros',
    },
    themeEmpty: 'Nenhum ainda',
    language: 'Idioma',
    pageLayout: 'Layout da página',
    layoutSection: 'Componentes comuns',
    homeSection: 'Módulos da página inicial',
    homeGroups: {
      header: 'Topo (fixo)',
      modules: 'Módulos de conteúdo',
    },
    homeEmpty: 'A página inicial ainda não tem módulos',
    variant: 'Estilo',
    widgetLayout: 'Layout',
    variantN: 'Estilo {n}',
    moveUp: 'Mover para cima',
    moveDown: 'Mover para baixo',
    collapse: 'Recolher',
    groupModules: 'Módulos do grupo',
  },
  home: {
    notice: {
      label: 'Avisos',
      search: 'Buscar',
    },
    quickEntry: {
      deposit: 'Depósito',
      bonus: 'Bônus',
      vip: 'VIP',
      withdraw: 'Saque',
    },
    account: {
      group: 'Conta e atalhos',
      userId: 'ID:{id}',
      balance: 'Saldo da conta',
    },
    jackpot: {
      title: 'Jackpot',
    },
    categoryNav: {
      popular: 'Popular',
      gameTitle: 'Categorias',
      providerTitle: 'Provedores',
      prev: 'Anterior',
      next: 'Próximo',
      slots: 'Slots',
      fishing: 'Pescaria',
      live: 'Live Casino',
    },
    ranking: {
      title: 'Ranking de prêmios',
      /** Group name in the layout panel */
      group: 'Ranking',
      /** Rank mark on the podium */
      mark: 'NO{rank}',
      /** Header of the ranking list */
      headers: {
        rank: 'Rank',
        user: 'Usuário',
        amount: 'Comissão',
      },
    },
    video: {
      play: 'Reproduzir vídeo',
    },
    download: {
      title: 'Baixar APP',
      description:
        '"Instale o app no seu celular para ter um atendimento mais prático e uma experiência excelente."',
      android: 'Aplicativo para Android',
      ios: 'Aplicativo para iOS',
      tag: 'Recompensas todos os dias!',
      caption: 'Aplicativo',
      androidName: 'para Android',
      iosName: 'para iOS',
    },
    games: {
      hot: 'Popular',
      hotGroup: 'Jogos populares',
      pg: 'PG',
      pgGroup: 'Jogos PG',
      tada: 'TaDa',
      tadaGroup: 'Jogos TaDa',
      viewAll: 'Ver Tudo',
      loadMore: 'Carregar mais',
    },
    showcase: {
      cards: 'Cartas',
      fishing: 'Pescaria',
      sports: 'Esportes',
      live: 'Ao Vivo',
      slot: 'Slots',
    },
    header: {
      pwaMessage: 'Baixe Nosso APP, Ganhe Super Prêmios!',
      pwaAction: 'Baixar APP',
      close: 'Fechar',
      menu: 'Menu',
      language: 'Alterar idioma',
      login: 'Login',
      register: 'Registro',
      deposit: 'Depósito',
    },
    footer: {
      contact: 'Fale conosco',
      certifications: 'Nota oficial',
      license:
        'Penguin.Game é operado pela Dubet N.V., número de registro da empresa 10692, com endereço registrado em Zuikertuintjeweg Z/N (Zuikertuin Tower), Curacao, e é licenciada e autorizada pelo governo de Curacao. A 8UBET.COM opera sob a Master License of Gaming Services Provider, N.V. Número da licença: GLH-OCCHKTW0672852023',
      copyright: '© {year} {brand} - Todos os direitos reservados.',
      version: 'ver:{version}',
    },
  },
  theme: {
    names: {
      'olive-green': 'Verde Oliva',
      'goldshine-green': 'Verde Dourado',
      'lime-green': 'Verde Limão',
    },
  },
  widgets: {
    common: {
      'module-frame': {
        name: 'Moldura do módulo',
        variants: {
          1: 'Nenhuma',
          2: 'Cartão',
          3: 'Contorno',
          4: 'Faixa com fundo',
          5: 'Fundo texturizado',
        },
      },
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
          2: 'Ilustrada',
        },
      },
    },
    home: {
      'pwa-banner': {
        name: 'Barra de instalação do app',
        variants: {
          1: 'Padrão',
        },
      },
      'top-nav': {
        name: 'Barra de navegação superior',
        variants: {
          1: 'Padrão',
          2: 'Centralizada',
        },
      },
      'banner-carousel': {
        name: 'Carrossel principal',
        variants: {
          1: 'Padrão',
          2: 'Largura total',
        },
      },
      'promo-grid': {
        name: 'Banners promocionais',
        variants: {
          1: 'Grade 2×2',
          2: 'Linha de 2',
          3: 'Linha de 3',
          4: '2 sobre 1',
          5: '2 ao lado de 1',
        },
      },
      'notice-bar': {
        name: 'Avisos e busca',
        variants: {
          1: 'Padrão',
          2: 'Gradiente',
        },
      },
      'account-info': {
        name: 'Informações da conta',
        variants: {
          1: 'Padrão',
        },
      },
      'quick-entry': {
        name: 'Atalhos',
        variants: {
          1: 'Padrão',
          2: 'Blocos',
        },
      },
      jackpot: {
        name: 'Jackpot',
        variants: {
          1: 'Padrão',
        },
      },
      'category-nav': {
        name: 'Categorias',
        variants: {
          1: 'Padrão',
          2: 'Faixa',
        },
      },
      'game-grid-nav': {
        name: 'Barra de título',
        variants: {
          1: 'Padrão',
        },
      },
      'custom-cards': {
        name: 'Cartões personalizados',
        variants: {
          1: 'Padrão',
          2: 'Fotográfico',
        },
        layouts: {
          '1-3': '1 grande + 3 pequenos',
          '1-4': '1 faixa + 4 pequenos',
          '2-3': '2 médios + 3 pequenos',
        },
      },
      'provider-cards': {
        name: 'Provedores em alta',
        variants: {
          1: 'Padrão',
          2: 'Capa',
        },
        layouts: {
          scroll: 'Rolagem',
          tile: 'Lado a lado',
        },
      },
      'category-cards': {
        name: 'Cartões de categoria',
        variants: {
          1: 'Com título',
        },
      },
      'game-grid': {
        name: 'Lista de jogos',
        variants: {
          1: '4 colunas',
        },
      },
      'game-grid-more': {
        name: 'Carregar mais',
        variants: {
          1: 'Padrão',
        },
      },
      'ranking-podium': {
        name: 'Ranking: top 3',
        variants: {
          1: 'Padrão',
          2: 'Blocos',
        },
      },
      'ranking-list': {
        name: 'Ranking: lista',
        variants: {
          1: 'Padrão',
          2: 'Tabela',
        },
      },
      video: {
        name: 'Vídeo',
        variants: {
          1: 'Padrão',
          2: 'Com moldura',
        },
      },
      'provider-grid': {
        name: 'Lista de provedores',
        variants: {
          1: '3 colunas',
        },
      },
      'download-bar': {
        name: 'Barra de download',
        variants: {
          1: 'Padrão',
          2: 'Cartão',
        },
      },
      'payment-methods': {
        name: 'Formas de pagamento',
        variants: {
          1: 'Padrão',
          2: 'Deslizante',
        },
      },
      'footer-contact': {
        name: 'Contatos do rodapé',
        variants: {
          1: 'Padrão',
        },
      },
      'footer-partners': {
        name: 'Parceiros do rodapé',
        variants: {
          1: 'Padrão',
        },
      },
      'footer-license': {
        name: 'Licença do rodapé',
        variants: {
          1: 'Padrão',
        },
      },
      'footer-brand': {
        name: 'Marca do rodapé',
        variants: {
          1: 'Padrão',
        },
      },
    },
  },
}

export default messages
