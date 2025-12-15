import React from 'react'
import { useTranslation } from 'react-i18next'

const Footer = () => {
  const { t } = useTranslation()

  return (
    <footer>
      <p className='flex items-center justify-center bg-white border-t border-gray-400 mt-auto py-3 text-sm text-textColor'>
        {t('footerText')} &copy; {new Date().getFullYear()}
      </p>
    </footer>
  )
}

export default Footer