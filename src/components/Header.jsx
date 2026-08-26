import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { FiMenu } from 'react-icons/fi'
import SideBar from './SideBar'
import LanguageSelector from './LanguageSelector'
import './Header.css'

const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { t } = useTranslation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
        <div className="header__inner container">

          <div className="header__left">
            <button
              className="header__hamburger"
              onClick={() => setSidebarOpen(true)}
              aria-label="Menu"
            >
              <FiMenu size={22} />
            </button>
          </div>

          <div className="header__logo">
            <a href="#hero" aria-label="MateusTatto">
              <img src="/logo/logo.webp" alt="MateusTatto" className="header__logo-img" />
            </a>
          </div>

          <div className="header__right">
            <LanguageSelector />
          </div>

        </div>
      </header>

      <SideBar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  )
}

export default Header
