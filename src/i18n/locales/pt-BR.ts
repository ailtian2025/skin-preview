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
    agentActivity: 'Atividade de afiliados',
    deposit: 'Depósito',
    profile: 'Perfil',
  },
  common: {
    placeholderHint: 'Conteúdo em breve',
    menu: 'Menu',
    language: 'Mudar idioma',
  },
  agentActivity: {
    title: 'Indique amigos para receber bônus',
    back: 'Voltar',
    close: 'Fechar',
    shareTitle: 'Compartilhamento Rápido',
    linkLabel: 'Meu link:',
    copy: 'Copiar link de convite',
    teamTitle: 'Os meus subordinados',
    teamSummary: '{invited} pessoas ({qualified} ativas)',
    details: 'Detalhes',
    rewardsTitle: 'Convide e Ganhe',
    inviteCount: 'Promoção {count} Pessoa',
    validInvites: 'Convites Válidos',
    bonus: 'Bônus',
    qualificationTitle: 'O que é o número de promoção efetiva? Preencha as seguintes condições.',
    minimumDeposit: 'Depósitos acumulados do subordinado',
    minimumWager: 'Quantidade de apostas acumuladas pelo subordinado',
    rulesTitle: 'Detalhes do Evento',
    currencyNote: '1 K equivale a 1.000.',
    emptyHistory: 'Nenhum bônus resgatado.',
    threshold: '≥{count}',
    bonusAmount: '+{amount}',
    amountRange: '{min}–{max}',
    rules: {
      invite: 'Convide amigos para resgatar bônus. Quanto mais pessoas você convidar, mais bônus receberá.',
      claim: 'Os bônus devem ser resgatados manualmente. Após a expiração, serão distribuídos automaticamente e poderão ser usados com outros bônus e comissões de afiliados.',
      wager: 'Os bônus, excluindo o principal, exigem 0 vezes de apostas válidas para saque.',
      account: 'Somente o titular da conta pode participar. Operações irregulares podem resultar no cancelamento, na dedução ou no congelamento dos bônus.',
    },
    status: {
      available: 'Resgatar',
      claimed: 'Recebido',
      locked: 'Bloqueado',
    },
    panels: {
      history: 'Histórico de resgates',
      team: 'Detalhes dos indicados',
      reward: 'Bônus por indicação',
      copied: 'Link de convite copiado',
      'copy-error': 'Copie o link de convite manualmente',
    },
    rewardMessages: {
      available: 'O resgate de demonstração foi registrado.',
      claimed: 'Este bônus já foi resgatado.',
      locked: 'Atinja o número necessário de convidados válidos para resgatar este bônus.',
    },
  },
  deposit: {
    title: 'Métodos de depósito',
    close: 'Fechar página de depósito',
    history: 'Histórico de depósitos',
    supportIntro: 'Se tiver algum problema, por favor, entre em contato com',
    supportLead: 'o nosso',
    support: 'suporte online',
    supportThanks: '. Obrigado!',
    online: 'Depósito on-line',
    offline: 'Depósito offline',
    latest: 'Último',
    channels: 'Canais de Depósito',
    payment: 'Pagamento',
    pixName: 'PIX name',
    amount: 'Montante',
    amountRange: "{'$'}{min} - {'$'}{max}",
    invalidAmount: 'Informe um valor entre {range} com até duas casas decimais.',
    extra: 'Extra +',
    gift: 'Gift+{rate}',
    presetAmounts: 'Valores predefinidos de depósito',
    hot: 'HOT',
    bonus: 'Participar do bônus de recarga',
    total: 'Total de depósito recebido',
    submit: 'Depositar Agora',
    offlineEmpty: 'Depósitos offline estão indisponíveis no momento.',
    done: 'Fechar',
    panel: {
      history: 'Nenhum depósito registrado.',
      support: 'O suporte online está indisponível na demonstração.',
      submit: 'Modo de demonstração. Nenhum pagamento foi iniciado.',
    },
  },
  profile: {
    languageName: 'Português',
    close: 'Fechar',
    account: {
      id: 'ID:{id}',
      copy: 'Copiar ID da conta',
      copied: 'ID da conta copiado',
      copyFailed: 'Não foi possível copiar o ID da conta',
      balance: 'Saldo',
      bonus: 'Bônus',
      refresh: 'Atualizar saldo',
      balanceCurrent: 'O saldo está atualizado',
      details: 'Detalhes da conta',
    },
    vip: {
      level: 'VIP {level}',
      current: 'Nível Atual',
      criteria: 'Critérios de Promoção',
      details: 'Detalhes VIP',
      deposit: 'Depósito necessário:',
      wager: 'Aposta necessária:',
      progress: '({current} / {target})',
      summary: 'O nível atual é {current}. O próximo nível é {next}.',
    },
    menu: {
      support: 'Suporte',
      reports: 'Relatórios',
      invite: 'Convidar',
      security: 'Centro de Segurança',
      language: 'Idioma',
      signOut: 'Sair da conta',
    },
    messages: {
      support: 'O suporte está indisponível na demonstração.',
      reports: 'Nenhum relatório disponível.',
      security: 'As configurações de segurança da conta estão indisponíveis na demonstração.',
      signIn: 'Entre na sua conta para ver este conteúdo.',
    },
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
    bonusesSection: 'Módulos da página de bônus',
    depositSection: 'Configuração da página de depósito',
    topSection: 'Topo',
    profileSection: 'Configuração da página de perfil',
    agentActivitySection: 'Configuração da atividade de afiliados',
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
    widgetState: 'Estado de exibição',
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
  bonuses: {
    tabs: {
      events: 'Eventos',
      rebate: 'Rebate',
      redeem: 'Resgate',
      history: 'Histórico',
      pending: 'Pendente',
    },
    endsAt: 'Termina em {time}',
    status: {
      active: 'Em Progresso',
      ended: 'Fim do evento',
    },
    // 演示数据（views/main/tabs/bonuses/demo.ts）的活动文案，活动接口接入后删除
    demo: {
      firstDeposit: 'Primeiro depósito',
      bonusUpTo: 'Bônus até',
      invite: 'CONVIDE E GANHE',
      firstDepositTitle: 'BÔNUS DE PRIMEIRO DEPÓSITO',
      inviteTitle: 'BÔNUS DE CONVITE',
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
    'agent-activity': {
      campaign: {
        name: 'Atividade de afiliados',
        variants: { 1: 'Baú', 2: 'Envelope vermelho', 3: 'Botão' },
      },
    },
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
      'page-header': {
        name: 'Cabeçalho da página',
      },
      'tab-bar': {
        name: 'Barra de navegação',
      },
    },
    bonuses: {
      'category-tabs': {
        name: 'Abas de categoria',
      },
      'event-list': {
        name: 'Lista de eventos',
      },
    },
    deposit: {
      header: { name: 'Cabeçalho de depósito' },
      'channel-tabs': { name: 'Canais de depósito' },
      'amount-fields': { name: 'Pagamento e valor' },
      'amount-presets': {
        name: 'Valores rápidos',
        layouts: { 'three-columns': 'Três colunas', 'two-columns': 'Duas colunas' },
      },
      'bonus-toggle': { name: 'Adesão ao bônus' },
      submit: { name: 'Total e envio' },
    },
    profile: {
      'account-card': { name: 'Cartão da conta' },
      'vip-card': { name: 'Cartão VIP', states: { regular: 'Nível padrão', 'max-level': 'Nível máximo' } },
      'menu-list': { name: 'Configurações' },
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
