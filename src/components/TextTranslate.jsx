import { useState } from 'react'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { useTranslator } from '../hooks/useTranslator'


const languages = [
    { code: 'en', name: "Inglês" },
    { code: 'es', name: "Espanhol" },
    { code: 'fr', name: "Francês" },
    { code: 'de', name: "Alemâo" },
    { code: 'it', name: "Italiano" },
    { code: 'pt', name: "Português" },
]

/*

    [ x ] - Selecionar os idiomas iniciais
    [ x ] - Saber quando o usuário digitou algo no textarea
    [ x ] - Reunir as informações para enviar ao servidor
      [ x ] - Idioma atual
      [ x ] -  Idioma a ser traduzido
      [ x ] - Texto traduzido  
    [ x ] - Ativar o loading
    [ ] - Mandar os dados para o servidor
    [ ] - Desativar o loading
      [ ] - ERRO - Mostrar o erro na tela
      [ ] - Monstrar o texto traduzido na tela    
    [ ] - Inverter os idiomas
      [ ] - Refazer a busca de tradução  

*/

const TextTranslate = () => {
    const { t } = useTranslation()

    const {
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
    } = useTranslator('pt', 'en')

    return (
        <main className='flex grow items-start justify-center px-4 py-8'>

            <div className='w-full max-w-5xl bg-white rounded-lg shadow-md overflow-hidden'>

                <div className='flex items-center justify-between p-4 border-b border-gray-200'>

                    <label htmlFor='source-language' className='sr-only'>
                        Idioma de origem
                    </label>
                    <select
                        id='source-language'
                        value={sourceLang}
                        onChange={event => setSourceLang(event.target.value)}
                        className='text-sm text-textColor bg-transparent border-none focus:outline-none cursor-pointer'
                    >
                        {languages.map((lang) => (
                            <option
                                key={lang.code}
                                value={lang.code}
                            >
                                {lang.name}
                            </option>
                        ))}
                    </select>

                    <button
                        type='button'
                        onClick={handleSwapLanguages}
                        disabled={isLoading}
                        className='p-2 rounded-full hover:bg-gray-100 outline-none disabled:opacity-50 disabled:cursor-not-allowed'
                    >
                        <svg
                            className='w-5 h-5 text-headerColor'
                            fill='none'
                            stroke='currentColor'
                            viewBox='0 2 24 24'
                            xmlns='http://www.w3.org/2000/svg'
                        >
                            <path
                                strokeLinecap='round'
                                strokeLinejoin='round'
                                strokeWidth={2}
                                d='M8 7h12m0 0l-4-4m4 4m0 6h4m0 0l4 4m-4-4l4-4'
                            />
                        </svg>
                    </button>

                    <label htmlFor='target-language' className='sr-only'>
                        Idioma de destino
                    </label>
                    <select
                        id='target-language'
                        value={targetLang}
                        onChange={event => setTargetLang(event.target.value)}
                        className='text-sm text-textColor bg-transparent border-none focus:outline-none cursor-pointer'
                    >
                        {languages.map((lang) => (
                            <option
                                key={lang.code}
                                value={lang.code}
                            >
                                {lang.name}
                            </option>
                        ))}
                    </select>

                </div>


                <div className='grid grid-cols-1 md:grid-cols-2'>
                    <div className='p-4 space-y-2'>
                        <label
                            htmlFor='source-text'
                            className='block text-sm font-medium text-textColor'
                        >
                            {t('sourceTextLabel')}
                        </label>
                        <textarea
                            id='source-text'
                            value={sourceText}
                            onChange={event => setSourceText(event.target.value)}
                            placeholder={t('sourcePlaceholder')}
                            className='w-full h-40 text-lg text-textColor bg-transparent resize-none border-none outline-none'>

                        </textarea>
                        <div className='mt-3 flex justify-end'>
                            <button
                                type='button'
                                onClick={handleTranslate}
                                disabled={!canTranslate || isLoading}
                                className='px-4 py-2 text-sm font-medium text-white bg-headerColor rounded-md shadow-sm hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed'
                            >
                                {isLoading ? t('translating') : t('translateButton')}
                            </button>
                        </div>
                    </div>

                    <div className='relative p-4 bg-secondaryBackground border-l border-gray-200'>
                        <h2 className='mb-2 text-sm font-medium text-textColor'>
                            {t('translationTitle')}
                        </h2>
                        <div className='relative min-h-[10rem] flex items-center justify-center'>
                            {isLoading ? (
                                <div className='flex flex-col items-center gap-2'>
                                    <div className='animate-spin rounded-full h-8 w-8 border-2 border-blue-600 border-t-transparent'></div>
                                    <p className='text-sm text-textColor'>
                                        {t('translatingDescription')}
                                    </p>
                                </div>
                            ) : (
                                <p
                                    className='w-full text-lg text-textColor whitespace-pre-wrap'
                                    aria-live='polite'
                                >
                                    {translatedText ||
                                        (!sourceText
                                            ? t('emptyTranslation')
                                            : t('promptToTranslate'))}
                                </p>
                            )}
                        </div>

                        {error && (
                            <p className='mt-3 text-sm text-red-600'>
                                {error}
                            </p>
                        )}
                    </div>

                </div>


            </div>



        </main>
    )
}

export default TextTranslate