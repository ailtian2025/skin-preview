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
  drawer: {
    title: 'Menu',
    close: 'Fechar menu',
    placeholder: 'Conteúdo do menu em breve',
    account: {
      balance: 'Saldo da conta',
      deposit: 'Depósito',
    },
    games: {
      title: 'Jogos Populares',
      subtitle: 'Selecionado entre mais de 2000 jogos',
    },
    activities: {
      lucky: 'LUCKY',
      vip: 'VIP',
      redeem: 'RESGATAR',
      spin: 'SPIN',
      affiliate: 'AFILIADO',
      promotions: 'PROMOÇÕES',
      events: 'EVENTOS',
      bonus: 'BÔNUS',
    },
    support: 'SUPORTE ONLINE',
    links: {
      security: 'SEGURANÇA',
      favorites: 'FAVORITOS',
      invite: 'CONVIDAR',
      promotion: 'PROMOÇÃO',
    },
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
    drawerSection: 'Gaveta',
    drawerEmpty: 'Nenhum módulo de conteúdo',
    contentModules: 'Módulos de conteúdo',
    pageSection: 'Configurações da página',
    pageEmpty: 'Esta página ainda não tem configurações',
    variant: 'Estilo',
    widgetLayout: 'Layout',
    width: 'Largura',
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
      drawer: {
        name: 'Gaveta',
        layouts: {
          left: 'Pela esquerda',
          right: 'Pela direita',
        },
      },
      'module-frame': {
        name: 'Moldura do módulo',
      },
      'module-placeholder': {
        name: 'Espaço reservado',
      },
      'tab-bar': {
        name: 'Barra de navegação',
      },
    },
    drawer: {
      account: {
        name: 'Barra da conta',
      },
      'activity-grid': {
        name: 'Atividades',
      },
      'game-card': {
        name: 'Cartão de jogos',
      },
      jackpot: {
        name: 'Jackpot',
      },
      'link-list': {
        name: 'Links rápidos',
      },
      'social-bar': {
        name: 'Redes sociais',
      },
    },
    home: {
      'pwa-banner': {
        name: 'Barra de instalação do app',
      },
      'top-nav': {
        name: 'Barra de navegação superior',
      },
      'banner-carousel': {
        name: 'Carrossel principal',
      },
      'promo-grid': {
        name: 'Banners promocionais',
      },
      'notice-bar': {
        name: 'Avisos e busca',
      },
      'account-info': {
        name: 'Informações da conta',
      },
      'quick-entry': {
        name: 'Atalhos',
      },
      jackpot: {
        name: 'Jackpot',
      },
      'category-nav': {
        name: 'Categorias',
      },
      'game-grid-nav': {
        name: 'Barra de título',
      },
      'custom-cards': {
        name: 'Cartões personalizados',
        layouts: {
          '1-3': '1 grande + 3 pequenos',
          '1-4': '1 faixa + 4 pequenos',
          '2-3': '2 médios + 3 pequenos',
        },
      },
      'provider-cards': {
        name: 'Provedores em alta',
        layouts: {
          scroll: 'Rolagem',
          tile: 'Lado a lado',
        },
      },
      'category-cards': {
        name: 'Cartões de categoria',
      },
      'game-grid': {
        name: 'Lista de jogos',
      },
      'game-grid-more': {
        name: 'Carregar mais',
      },
      'ranking-podium': {
        name: 'Ranking: top 3',
      },
      'ranking-list': {
        name: 'Ranking: lista',
      },
      video: {
        name: 'Vídeo',
      },
      'provider-grid': {
        name: 'Lista de provedores',
      },
      'download-bar': {
        name: 'Barra de download',
      },
      'payment-methods': {
        name: 'Formas de pagamento',
      },
      'footer-contact': {
        name: 'Contatos do rodapé',
      },
      'footer-partners': {
        name: 'Parceiros do rodapé',
      },
      'footer-license': {
        name: 'Licença do rodapé',
      },
      'footer-brand': {
        name: 'Marca do rodapé',
      },
    },
  },
}

export default messages
