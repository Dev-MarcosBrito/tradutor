import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  pt: {
    translation: {
      appTitle: 'Tradutor',
      sourceTextLabel: 'Texto de origem',
      sourcePlaceholder: 'Digite seu texto...',
      translateButton: 'Traduzir',
      translating: 'Traduzindo...',
      translatingDescription: 'Traduzindo texto...',
      translationTitle: 'Tradução',
      emptyTranslation: 'A tradução aparecerá aqui.',
      promptToTranslate: 'Clique em "Traduzir" para ver o resultado.',
      footerText: 'Desenvolvido por - Marcos Brito',
    },
  },
  en: {
    translation: {
      appTitle: 'Translator',
      sourceTextLabel: 'Source text',
      sourcePlaceholder: 'Type your text...',
      translateButton: 'Translate',
      translating: 'Translating...',
      translatingDescription: 'Translating text...',
      translationTitle: 'Translation',
      emptyTranslation: 'The translation will appear here.',
      promptToTranslate: 'Click "Translate" to see the result.',
      footerText: 'Developed by - Marcos Brito',
    },
  },
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'pt',
    fallbackLng: 'pt',
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n


