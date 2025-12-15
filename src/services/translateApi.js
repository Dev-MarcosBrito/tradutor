export async function translateText(sourceLang, targetLang, text) {
  if (!text?.trim()) {
    return {
      translatedText: '',
    }
  }

  const encodedText = encodeURIComponent(text.trim())
  const url = `https://api.mymemory.translated.net/get?q=${encodedText}&langpair=${sourceLang}|${targetLang}`

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error('Falha ao se comunicar com o serviço de tradução.')
  }

  const data = await response.json()

  const translatedText = data?.responseData?.translatedText

  if (!translatedText) {
    throw new Error('Resposta inválida do serviço de tradução.')
  }

  return { translatedText }
}


