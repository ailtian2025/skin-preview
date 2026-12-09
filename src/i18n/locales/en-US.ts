import type { MessageSchema } from './zh-CN'

/** English. Typed by zh-CN so that a missing or misspelled key fails type-check. */
const messages: MessageSchema = {
  nav: {
    home: 'Home',
    category: 'Category',
    discover: 'Discover',
    message: 'Messages',
    mine: 'Me',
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
      'deep-sea-teal': 'Deep Sea Teal',
      'supreme-green': 'Supreme Green',
    },
  },
}

export default messages
