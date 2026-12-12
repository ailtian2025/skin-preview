import type { MessageSchema } from './zh-CN'

/** English. Typed by zh-CN so that a missing or misspelled key fails type-check. */
const messages: MessageSchema = {
  brand: {
    name: 'Penguin',
    tagline: 'Games',
  },
  nav: {
    home: 'Home',
    bonuses: 'Bonuses',
    share: 'Share',
    deposit: 'Deposit',
    profile: 'Profile',
  },
  common: {
    placeholderHint: 'Content coming soon',
  },
  shell: {
    session: 'Login state',
    loggedIn: 'Logged in',
    loggedOut: 'Logged out',
    categoryNav: 'Category navigation',
    providerCategories: 'Provider categories',
    gameCategories: 'Game categories',
    themeSchemes: {
      dark: 'Dark themes',
      light: 'Light themes',
    },
    themeEmpty: 'None yet',
    language: 'Language',
    pageLayout: 'Page layout',
    layoutSection: 'Shared widgets',
    homeSection: 'Home modules',
    homeGroups: {
      header: 'Header (sticky)',
      modules: 'Content modules',
    },
    homeEmpty: 'No modules on the home page yet',
    variant: 'Style',
    widgetLayout: 'Layout',
    variantN: 'Style {n}',
    moveUp: 'Move up',
    moveDown: 'Move down',
    collapse: 'Collapse',
    groupModules: 'Modules in group',
  },
  home: {
    notice: {
      label: 'Announcements',
      search: 'Search',
    },
    quickEntry: {
      deposit: 'Deposit',
      bonus: 'Bonus',
      vip: 'VIP',
      withdraw: 'Withdraw',
    },
    account: {
      group: 'Account & shortcuts',
      userId: 'ID:{id}',
      balance: 'Account balance',
    },
    jackpot: {
      title: 'Jackpot',
    },
    categoryNav: {
      popular: 'Popular',
      gameTitle: 'Categories',
      providerTitle: 'Providers',
      prev: 'Previous',
      next: 'Next',
      slots: 'Slots',
      fishing: 'Fishing',
      live: 'Live Casino',
    },
    ranking: {
      title: 'Prize ranking',
      /** Group name in the layout panel */
      group: 'Ranking',
      /** Rank mark on the podium */
      mark: 'NO{rank}',
      /** Header of the ranking list */
      headers: {
        rank: 'Rank',
        user: 'User',
        amount: 'Prize',
      },
    },
    video: {
      play: 'Play video',
    },
    download: {
      title: 'Download App',
      description:
        '"Please install the app on your mobile device for a more convenient service and excellent experience."',
      android: 'Application for Android',
      ios: 'Application for iOS',
      tag: 'Rewards every day!',
      caption: 'Application',
      androidName: 'for Android',
      iosName: 'for iOS',
    },
    games: {
      hot: 'Popular',
      hotGroup: 'Popular games',
      pg: 'PG',
      pgGroup: 'PG Games',
      tada: 'TaDa',
      tadaGroup: 'TaDa Games',
      viewAll: 'View all',
      loadMore: 'Load more',
    },
    showcase: {
      cards: 'Card Games',
      fishing: 'Fishing',
      sports: 'Sports',
      live: 'Live',
      slot: 'Slots',
    },
    header: {
      pwaMessage: 'Get our app and win super prizes!',
      pwaAction: 'Get app',
      close: 'Close',
      menu: 'Menu',
      language: 'Change language',
      login: 'Log in',
      register: 'Sign up',
      deposit: 'Deposit',
    },
    footer: {
      contact: 'Contact us',
      certifications: 'Certifications',
      license:
        'Penguin.Game is operated by Dubet N.V., company registration number 10692, with its registered address at Zuikertuintjeweg Z/N (Zuikertuin Tower), Curacao, and is licensed and authorized by the government of Curacao. 8UBET.COM operates under the Master License of Gaming Services Provider, N.V. License number: GLH-OCCHKTW0672852023',
      copyright: '© {year} {brand} - All rights reserved.',
      version: 'ver:{version}',
    },
  },
  theme: {
    names: {
      'olive-green': 'Olive Green',
      'goldshine-green': 'Goldshine Green',
      'lime-green': 'Lime Green',
    },
  },
  widgets: {
    common: {
      'module-frame': {
        name: 'Module frame',
        variants: {
          1: 'None',
          2: 'Card',
          3: 'Outline',
          4: 'Full-width fill',
          5: 'Textured fill',
        },
      },
      'module-placeholder': {
        name: 'Placeholder',
        variants: {
          1: 'Dashed outline',
          2: 'Solid card',
        },
      },
      'tab-bar': {
        name: 'Tab bar',
        variants: {
          1: 'Raised center',
          2: 'Illustrated',
        },
      },
    },
    home: {
      'pwa-banner': {
        name: 'PWA install bar',
        variants: {
          1: 'Default',
        },
      },
      'top-nav': {
        name: 'Top navigation bar',
        variants: {
          1: 'Default',
          2: 'Centered',
        },
      },
      'banner-carousel': {
        name: 'Main carousel',
        variants: {
          1: 'Default',
          2: 'Full width',
        },
      },
      'promo-grid': {
        name: 'Promo tiles',
        variants: {
          1: 'Grid 2×2',
          2: 'Row of 2',
          3: 'Row of 3',
          4: '2 over 1',
          5: '2 beside 1',
        },
      },
      'notice-bar': {
        name: 'Notice & search',
        variants: {
          1: 'Default',
          2: 'Gradient',
        },
      },
      'account-info': {
        name: 'Account info',
        variants: {
          1: 'Default',
        },
      },
      'quick-entry': {
        name: 'Quick entries',
        variants: {
          1: 'Default',
          2: 'Tiles',
        },
      },
      jackpot: {
        name: 'Jackpot',
        variants: {
          1: 'Default',
        },
      },
      'category-nav': {
        name: 'Category tabs',
        variants: {
          1: 'Default',
          2: 'Strip',
        },
      },
      'game-grid-nav': {
        name: 'Title bar',
        variants: {
          1: 'Default',
        },
      },
      'custom-cards': {
        name: 'Custom cards',
        variants: {
          1: 'Default',
          2: 'Photo',
        },
        layouts: {
          '1-3': '1 large + 3 small',
          '1-4': '1 banner + 4 small',
          '2-3': '2 medium + 3 small',
        },
      },
      'provider-cards': {
        name: 'Hot providers',
        variants: {
          1: 'Default',
          2: 'Cover',
        },
        layouts: {
          scroll: 'Scroll',
          tile: 'Tile',
        },
      },
      'category-cards': {
        name: 'Category cards',
        variants: {
          1: 'With title',
        },
      },
      'game-grid': {
        name: 'Game list',
        variants: {
          1: '4 columns',
        },
      },
      'game-grid-more': {
        name: 'Load more',
        variants: {
          1: 'Default',
        },
      },
      'ranking-podium': {
        name: 'Ranking top 3',
        variants: {
          1: 'Default',
          2: 'Blocks',
        },
      },
      'ranking-list': {
        name: 'Ranking list',
        variants: {
          1: 'Default',
          2: 'Table',
        },
      },
      video: {
        name: 'Video',
        variants: {
          1: 'Default',
          2: 'Framed',
        },
      },
      'provider-grid': {
        name: 'Provider list',
        variants: {
          1: '3 columns',
        },
      },
      'download-bar': {
        name: 'Download bar',
        variants: {
          1: 'Default',
          2: 'Card',
        },
      },
      'payment-methods': {
        name: 'Payment methods',
        variants: {
          1: 'Default',
          2: 'Scrolling',
        },
      },
      'footer-contact': {
        name: 'Footer contacts',
        variants: {
          1: 'Default',
        },
      },
      'footer-partners': {
        name: 'Footer partners',
        variants: {
          1: 'Default',
        },
      },
      'footer-license': {
        name: 'Footer license',
        variants: {
          1: 'Default',
        },
      },
      'footer-brand': {
        name: 'Footer brand',
        variants: {
          1: 'Default',
        },
      },
    },
  },
}

export default messages
