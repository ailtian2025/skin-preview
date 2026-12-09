import type { MessageSchema } from './zh-CN'

/** English. Typed by zh-CN so that a missing or misspelled key fails type-check. */
const messages: MessageSchema = {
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
    theme: 'Theme',
    language: 'Language',
    pageLayout: 'Page layout',
    layoutSection: 'Shared widgets',
    homeSection: 'Home modules',
    homeEmpty: 'No modules on the home page yet',
    variant: 'Style',
    variantN: 'Style {n}',
    moveUp: 'Move up',
    moveDown: 'Move down',
  },
  home: {
    modules: {
      promo: 'Promo carousel',
      notice: 'Notice & search',
      quickActions: 'Quick actions',
      jackpot: 'Jackpot',
      categoryNav: 'Category nav',
      gamesHot: 'Hot games',
      gamesPg: 'PG games',
      gamesTada: 'TaDa games',
      ranking: 'Ranking',
      footer: 'Footer',
    },
  },
  theme: {
    names: {
      'olive-green': 'Olive Green',
      'deep-sea-teal': 'Deep Sea Teal',
      'supreme-green': 'Supreme Green',
    },
  },
  widgets: {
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
        2: 'Flat',
      },
    },
  },
}

export default messages
