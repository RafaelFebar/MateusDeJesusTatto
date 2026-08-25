import { useTranslation } from 'react-i18next'
import 'flag-icons/css/flag-icons.min.css'
import './LanguageSelector.css'

const LANGUAGES = [
  { code: 'pt', countryCode: 'br', label: 'PT' },
  { code: 'en', countryCode: 'us', label: 'EN' },
  { code: 'es', countryCode: 'es', label: 'ES' },
]

const LanguageSelector = () => {
  const { i18n } = useTranslation()
  const currentLang = i18n.language?.split('-')[0] || 'pt'

  return (
    <div className="lang-selector">
      {LANGUAGES.map(({ code, countryCode, label }) => (
        <button
          key={code}
          className={`lang-selector__btn${currentLang === code ? ' lang-selector__btn--active' : ''}`}
          onClick={() => i18n.changeLanguage(code)}
          aria-label={`Mudar idioma para ${label}`}
          title={label}
        >
          <span className={`fi fi-${countryCode} lang-selector__flag`} />
        </button>
      ))}
    </div>
  )
}

export default LanguageSelector
