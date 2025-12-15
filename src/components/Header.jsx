import React from 'react'
import { useTranslation } from 'react-i18next'

const Header = () => {
    const { t } = useTranslation()

    return (
        <header className='bg-white shadow-sm'>
            <div className='max-w-5xl mx-auto px-4 py-3 flex items-center'>
                <h1 className='text-headerColor text-2xl font-semibold'>
                    {t('appTitle')}
                </h1>
            </div>
        </header>
    )
}

export default Header