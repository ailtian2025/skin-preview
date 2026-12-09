import type { MessageSchema } from './zh-CN'

/** Português (Brasil). Typed by zh-CN so that a missing or misspelled key fails type-check. */
const messages: MessageSchema = {
  nav: {
    home: 'Início',
    category: 'Categorias',
    discover: 'Descobrir',
    message: 'Mensagens',
    mine: 'Perfil',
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
      'deep-sea-teal': 'Verde-azulado Profundo',
      'supreme-green': 'Verde Supremo',
    },
  },
}

export default messages
