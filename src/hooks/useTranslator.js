import { useCallback, useState } from 'react'
import { translateText } from '../services/translateApi'

export function useTranslator(initialSource = 'pt', initialTarget = 'en') {
  const [sourceLang, setSourceLang] = useState(initialSource)
  const [targetLang, setTargetLang] = useState(initialTarget)
  const [sourceText, setSourceText] = useState('')
  const [translatedText, setTranslatedText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const canTranslate =
    !!sourceText.trim() && sourceLang && targetLang && sourceLang !== targetLang

  const handleTranslate = useCallback(async () => {
    if (!canTranslate) {
      if (!sourceText.trim()) {
        setTranslatedText('')
      }
      return
    }

    try {
      setIsLoading(true)
      setError(null)

      const { translatedText } = await translateText(
        sourceLang,
        targetLang,
        sourceText,
      )

      setTranslatedText(translatedText)
    } catch (err) {
      setError(err.message || 'Não foi possível traduzir o texto.')
      setTranslatedText('')
    } finally {
      setIsLoading(false)
    }
  }, [canTranslate, sourceLang, targetLang, sourceText])

  const handleSwapLanguages = useCallback(() => {
    if (isLoading) return

    setSourceLang((prevSource) => {
      const newSource = targetLang
      setTargetLang(prevSource)
      return newSource
    })

    if (translatedText) {
      setSourceText(translatedText)
      setTranslatedText('')
    }
  }, [isLoading, targetLang, translatedText])

  return {
    sourceLang,
    targetLang,
    sourceText,
    translatedText,
    isLoading,
    error,
    canTranslate,
    setSourceLang,
    setTargetLang,
    setSourceText,
    handleTranslate,
    handleSwapLanguages,
  }
}


