import { useTranslation } from 'react-i18next'
import { FiInstagram, FiFacebook } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import './Footer.css'

const DEV_MSG = encodeURIComponent(
  'Olá, Rafael! Vi o site do Mateus de Jesus Tattoo e adorei o trabalho. Tenho interesse em criar um site também. Podemos conversar?'
)

const Footer = () => {
  const { t } = useTranslation()

  return (
    <footer className="footer">

      {/* Faixa verde decorativa */}
      <div className="footer__green-bar" />

      <div className="container">

        {/* Topo: logo + redes sociais */}
        <div className="footer__top">

          <div className="footer__logo">
            <img src="/logo/logo.webp" alt="MateusTatto" className="footer__logo-img" />
          </div>

          <div className="footer__social">
            <a
              href="https://www.instagram.com/mateusdejesustattoo"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
            >
              <FiInstagram size={18} />
              <span>@mateusdejesustattoo</span>
            </a>
            <a
              href="https://www.facebook.com/jesusinktattooo/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
            >
              <FiFacebook size={18} />
              <span>jesusinktattooo</span>
            </a>
            <a
              href="https://wa.me/5511994752850"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link footer__social-link--whatsapp"
            >
              <FaWhatsapp size={18} />
              <span>+55 11 99475-2850</span>
            </a>
          </div>

        </div>

        {/* Rodapé: copyright + dev */}
        <div className="footer__bottom">
          <p className="footer__copy">{t('footer.copyright')}</p>
          <a
            href={`https://wa.me/5511998508868?text=${DEV_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__dev-link"
          >
            <FaWhatsapp size={13} />
            <span>{t('footer.devCta')}</span>
          </a>
        </div>

      </div>
    </footer>
  )
}

export default Footer
