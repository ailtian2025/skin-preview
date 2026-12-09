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
  },
  theme: {
    names: {
      'olive-green': 'Olive Green',
      'deep-sea-teal': 'Deep Sea Teal',
      'supreme-green': 'Supreme Green',
    },
  },
}

export default messages
