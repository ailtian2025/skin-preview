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
  drawer: {
    title: 'Menu',
    close: 'Close menu',
    placeholder: 'Menu content coming soon',
    account: {
      balance: 'Account balance',
      deposit: 'Deposit',
    },
    games: {
      title: 'Popular Games',
      subtitle: 'Selected from over 2000 games',
    },
    activities: {
      lucky: 'LUCKY',
      vip: 'VIP',
      redeem: 'REDEEM',
      spin: 'SPIN',
      affiliate: 'AFFILIATE',
      promotions: 'PROMOTIONS',
      events: 'EVENTS',
      bonus: 'BONUS',
    },
    support: 'ONLINE SUPPORT',
    links: {
      security: 'SECURITY',
      favorites: 'FAVORITES',
      invite: 'INVITE',
      promotion: 'PROMOTION',
    },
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
    drawerSection: 'Drawer',
    drawerEmpty: 'No content modules',
    contentModules: 'Content modules',
    pageSection: 'Page settings',
    pageEmpty: 'No settings for this page yet',
    variant: 'Style',
    widgetLayout: 'Layout',
    width: 'Width',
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
      drawer: {
        name: 'Drawer',
        layouts: {
          left: 'From left',
          right: 'From right',
        },
      },
      'module-frame': {
        name: 'Module frame',
      },
      'module-placeholder': {
        name: 'Placeholder',
      },
      'tab-bar': {
        name: 'Tab bar',
      },
    },
    drawer: {
      account: {
        name: 'Account bar',
      },
      'activity-grid': {
        name: 'Activity entries',
      },
      'game-card': {
        name: 'Game card',
      },
      jackpot: {
        name: 'Jackpot',
      },
      'link-list': {
        name: 'Quick links',
      },
      'social-bar': {
        name: 'Social bar',
      },
    },
    home: {
      'pwa-banner': {
        name: 'PWA install bar',
      },
      'top-nav': {
        name: 'Top navigation bar',
      },
      'banner-carousel': {
        name: 'Main carousel',
      },
      'promo-grid': {
        name: 'Promo tiles',
      },
      'notice-bar': {
        name: 'Notice & search',
      },
      'account-info': {
        name: 'Account info',
      },
      'quick-entry': {
        name: 'Quick entries',
      },
      jackpot: {
        name: 'Jackpot',
      },
      'category-nav': {
        name: 'Category tabs',
      },
      'game-grid-nav': {
        name: 'Title bar',
      },
      'custom-cards': {
        name: 'Custom cards',
        layouts: {
          '1-3': '1 large + 3 small',
          '1-4': '1 banner + 4 small',
          '2-3': '2 medium + 3 small',
        },
      },
      'provider-cards': {
        name: 'Hot providers',
        layouts: {
          scroll: 'Scroll',
          tile: 'Tile',
        },
      },
      'category-cards': {
        name: 'Category cards',
      },
      'game-grid': {
        name: 'Game list',
      },
      'game-grid-more': {
        name: 'Load more',
      },
      'ranking-podium': {
        name: 'Ranking top 3',
      },
      'ranking-list': {
        name: 'Ranking list',
      },
      video: {
        name: 'Video',
      },
      'provider-grid': {
        name: 'Provider list',
      },
      'download-bar': {
        name: 'Download bar',
      },
      'payment-methods': {
        name: 'Payment methods',
      },
      'footer-contact': {
        name: 'Footer contacts',
      },
      'footer-partners': {
        name: 'Footer partners',
      },
      'footer-license': {
        name: 'Footer license',
      },
      'footer-brand': {
        name: 'Footer brand',
      },
    },
  },
}

export default messages
