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
    agentActivity: 'Agent activity',
    deposit: 'Deposit',
    profile: 'Profile',
  },
  common: {
    placeholderHint: 'Content coming soon',
    menu: 'Menu',
    language: 'Change language',
  },
  agentActivity: {
    title: 'Invite friends to earn rewards',
    back: 'Back',
    close: 'Close',
    shareTitle: 'Quick share',
    linkLabel: 'My link:',
    copy: 'Copy invitation link',
    teamTitle: 'My referrals',
    teamSummary: '{invited} referrals ({qualified} qualified)',
    details: 'Details',
    rewardsTitle: 'Invite and earn',
    inviteCount: '{count} referrals',
    validInvites: 'Qualified referrals',
    bonus: 'Bonus',
    qualificationTitle: 'What counts as a qualified referral?',
    minimumDeposit: 'Referral’s total deposits',
    minimumWager: 'Referral’s total wagers',
    rulesTitle: 'Event details',
    currencyNote: '1 K equals 1,000.',
    emptyHistory: 'No rewards claimed yet.',
    threshold: '≥{count}',
    bonusAmount: '+{amount}',
    amountRange: '{min}–{max}',
    rules: {
      invite: 'Invite friends to earn rewards. More referrals unlock more rewards.',
      claim: 'Claim bonuses manually. After the event ends, bonuses are distributed automatically and can be used with other agent rewards and commissions.',
      wager: 'Bonus withdrawals require 0× qualifying wagers on the bonus amount, excluding the principal.',
      account: 'Only the account holder may participate. Irregular activity may lead to cancellation, deduction, or freezing of rewards.',
    },
    status: {
      available: 'Claim',
      claimed: 'Received',
      locked: 'Locked',
    },
    panels: {
      history: 'Reward history',
      team: 'Referral details',
      reward: 'Referral reward',
      copied: 'Invitation link copied',
      'copy-error': 'Copy the invitation link manually',
    },
    rewardMessages: {
      available: 'Your demo claim was recorded.',
      claimed: 'This reward has already been claimed.',
      locked: 'Reach the required number of qualified referrals to claim this reward.',
    },
  },
  deposit: {
    title: 'Deposit methods',
    close: 'Close deposit page',
    history: 'Deposit history',
    supportIntro: 'If you have any trouble, please contact',
    supportLead: 'our',
    support: 'online support',
    supportThanks: '. Thank you!',
    online: 'Online deposit',
    offline: 'Offline deposit',
    latest: 'Latest',
    channels: 'Deposit channels',
    payment: 'Payment',
    pixName: 'PIX name',
    amount: 'Amount',
    amountRange: "{'$'}{min} - {'$'}{max}",
    invalidAmount: 'Enter an amount between {range} with up to two decimal places.',
    extra: 'Extra +',
    gift: 'Gift+{rate}',
    presetAmounts: 'Preset deposit amounts',
    hot: 'HOT',
    bonus: 'Join the deposit bonus',
    total: 'Total deposit received',
    submit: 'Deposit now',
    offlineEmpty: 'Offline deposits are currently unavailable.',
    done: 'Close',
    panel: {
      history: 'No deposits yet.',
      support: 'Online support is unavailable in the demo.',
      submit: 'Demo mode. No payment was initiated.',
    },
  },
  profile: {
    languageName: 'English',
    close: 'Close',
    account: {
      id: 'ID:{id}',
      copy: 'Copy account ID',
      copied: 'Account ID copied',
      copyFailed: 'Couldn\'t copy the account ID',
      balance: 'Balance',
      bonus: 'Bonus',
      refresh: 'Refresh balance',
      balanceCurrent: 'Balance is up to date',
      details: 'Account details',
    },
    vip: {
      level: 'VIP {level}',
      current: 'Current level',
      criteria: 'Promotion criteria',
      details: 'VIP details',
      deposit: 'Required deposit:',
      wager: 'Required wager:',
      progress: '({current} / {target})',
      summary: 'Current level is {current}. The next level is {next}.',
    },
    menu: {
      support: 'Support',
      reports: 'Reports',
      invite: 'Invite',
      security: 'Security Center',
      language: 'Language',
      signOut: 'Sign out',
    },
    messages: {
      support: 'Support is unavailable in the demo.',
      reports: 'No reports yet.',
      security: 'Account security settings are unavailable in the demo.',
      signIn: 'Sign in to view this content.',
    },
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
    bonusesSection: 'Bonuses page modules',
    depositSection: 'Deposit page settings',
    topSection: 'Header',
    profileSection: 'Profile page settings',
    agentActivitySection: 'Agent activity settings',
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
    widgetState: 'Display state',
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
  bonuses: {
    tabs: {
      events: 'Events',
      rebate: 'Rebate',
      redeem: 'Redeem',
      history: 'History',
      pending: 'Pending',
    },
    endsAt: 'Ends {time}',
    status: {
      active: 'In progress',
      ended: 'Ended',
    },
    // 演示数据（views/main/tabs/bonuses/demo.ts）的活动文案，活动接口接入后删除
    demo: {
      firstDeposit: 'First deposit',
      bonusUpTo: 'Bonus up to',
      invite: 'INVITE & EARN',
      firstDepositTitle: 'FIRST DEPOSIT BONUS',
      inviteTitle: 'INVITE FRIENDS BONUS',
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
    'agent-activity': {
      campaign: {
        name: 'Agent activity',
        variants: { 1: 'Treasure chest', 2: 'Red envelope', 3: 'Button' },
      },
    },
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
      'page-header': {
        name: 'Page header',
      },
      'tab-bar': {
        name: 'Tab bar',
      },
    },
    bonuses: {
      'category-tabs': {
        name: 'Category tabs',
      },
      'event-list': {
        name: 'Event list',
      },
    },
    deposit: {
      header: { name: 'Deposit header' },
      'channel-tabs': { name: 'Deposit channels' },
      'amount-fields': { name: 'Payment and amount' },
      'amount-presets': {
        name: 'Preset amounts',
        layouts: { 'three-columns': 'Three columns', 'two-columns': 'Two columns' },
      },
      'bonus-toggle': { name: 'Bonus opt-in' },
      submit: { name: 'Total and submit' },
    },
    profile: {
      'account-card': { name: 'Account card' },
      'vip-card': { name: 'VIP card', states: { regular: 'Standard level', 'max-level': 'Max level' } },
      'menu-list': { name: 'Settings links' },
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
