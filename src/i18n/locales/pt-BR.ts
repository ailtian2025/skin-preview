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
  },
  theme: {
    names: {
      'olive-green': 'Verde Oliva',
      'deep-sea-teal': 'Verde-azulado Profundo',
      'supreme-green': 'Verde Supremo',
    },
  },
}

export default messages
