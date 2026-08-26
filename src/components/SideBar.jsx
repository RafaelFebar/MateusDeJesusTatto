import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FiX, FiInstagram, FiFacebook } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import './SideBar.css'

const NAV_LINKS = [
  { key: 'sobre',       href: '#sobre' },
  { key: 'portfolio',   href: '#portfolio' },
  { key: 'depoimentos', href: '#depoimentos' },
  { key: 'localizacao', href: '#localizacao' },
  { key: 'orcamento',   href: '#orcamento' },
]

const SideBar = ({ isOpen, onClose }) => {
  const { t } = useTranslation()

  const handleNavClick = (href) => {
    onClose()
    setTimeout(() => {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }, 300)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="sidebar-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.nav
            className="sidebar-panel"
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header da sidebar */}
            <div className="sidebar-head">
              <button className="sidebar-close" onClick={onClose} aria-label="Fechar menu">
                <FiX size={22} />
              </button>
            </div>

            {/* Links de navegação */}
            <ul className="sidebar-nav">
              {NAV_LINKS.map(({ key, href }, i) => (
                <motion.li
                  key={key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <a
                    className="sidebar-nav__link"
                    href={href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(href) }}
                  >
                    {t(`nav.${key}`)}
                  </a>
                </motion.li>
              ))}
            </ul>

            {/* Redes sociais */}
            <div className="sidebar-social">
              <p className="sidebar-social__label">{t('nav.redesSociais')}</p>
              <div className="sidebar-social__links">
                <a
                  href="https://www.instagram.com/mateusdejesustattoo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sidebar-social__link"
                >
                  <FiInstagram size={18} />
                  <span>@mateusdejesustattoo</span>
                </a>
                <a
                  href="https://www.facebook.com/jesusinktattooo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sidebar-social__link"
                >
                  <FiFacebook size={18} />
                  <span>jesusinktattooo</span>
                </a>
                <a
                  href="https://wa.me/5511988354533"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sidebar-social__link sidebar-social__link--whatsapp"
                >
                  <FaWhatsapp size={18} />
                  <span>+55 11 98835-4533</span>
                </a>
              </div>
            </div>

          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default SideBar
