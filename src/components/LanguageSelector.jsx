import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { FiChevronDown } from 'react-icons/fi'
import 'flag-icons/css/flag-icons.min.css'
import './LanguageSelector.css'

const LANGUAGES = [
  { code: 'pt', countryCode: 'br', label: 'Português' },
  { code: 'en', countryCode: 'us', label: 'English' },
  { code: 'es', countryCode: 'es', label: 'Español' },
  { code: 'fr', countryCode: 'fr', label: 'Français' },
]

const LanguageSelector = () => {
  const { i18n, t } = useTranslation()
  const selectorRef = useRef(null)
  const currentLang = i18n.language?.split('-')[0] || 'pt'
  const selectedLanguage = LANGUAGES.find(({ code }) => code === currentLang) || LANGUAGES[0]

  const changeLanguage = (code) => {
    i18n.changeLanguage(code)
    selectorRef.current.open = false
  }

  return (
    <details className="lang-selector" ref={selectorRef}>
      <summary className="lang-selector__toggle" aria-label={t('languageSelector.label')}>
        <span className="lang-selector__label">{t('languageSelector.label')}</span>
        <span className={`fi fi-${selectedLanguage.countryCode} lang-selector__flag`} aria-hidden="true" />
        <FiChevronDown className="lang-selector__chevron" aria-hidden="true" />
      </summary>
      <div className="lang-selector__options">
        {LANGUAGES.map(({ code, countryCode, label }) => (
          <button
            key={code}
            className={`lang-selector__option${currentLang === code ? ' lang-selector__option--active' : ''}`}
            onClick={() => changeLanguage(code)}
            aria-current={currentLang === code ? 'true' : undefined}
          >
            <span className={`fi fi-${countryCode} lang-selector__flag`} aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </details>
  )
}

export default LanguageSelector
