import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FiMapPin, FiClock, FiInstagram } from 'react-icons/fi'
import SectionLabel from '@components/SectionLabel'
import Button from '@components/Button'
import './Localizacao.css'

// ─────────────────────────────────────────────────────────
// INTERRUPTOR: mude para `true` quando o estúdio tiver
// localização fixa e quiser exibir o mapa e endereço.
const SHOW_LOCALIZACAO = false
// ─────────────────────────────────────────────────────────

const Localizacao = () => {
  const { t } = useTranslation()

  if (!SHOW_LOCALIZACAO) {
    return (
      <section className="localizacao section" id="localizacao">
        <div className="container">
          <SectionLabel text={t('localizacao.label')} />
          <motion.div
            className="loc__viagem"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
          >
            <p className="loc__viagem-icon">✈</p>
            <h2 className="loc__viagem-titulo">Em viagem.</h2>
            <p className="loc__viagem-sub">
              No momento, Mateus não possui localização fixa —<br />
              ele está na estrada, levando o trabalho até onde for.
            </p>
            <a
              href="https://www.instagram.com/mateusdejesustattoo"
              target="_blank"
              rel="noopener noreferrer"
              className="loc__viagem-link"
            >
              <FiInstagram size={16} />
              Acompanhe pelo Instagram
            </a>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="localizacao section" id="localizacao">
      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <SectionLabel text={t('localizacao.label')} />
        </motion.div>

        <div className="loc__grid">

          {/* ── Info ── */}
          <motion.div
            className="loc__info"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: '-60px' }}
          >
            <h2 className="loc__titulo">{t('localizacao.titulo')}</h2>

            <div className="loc__address">
              <FiMapPin size={16} className="loc__icon" />
              <div>
                <p className="loc__rua">{t('localizacao.endereco')}</p>
                <p className="loc__cidade">{t('localizacao.cidade')}</p>
              </div>
            </div>

            <div className="loc__badge">
              <FiClock size={14} />
              <span>{t('localizacao.info')}</span>
            </div>

            <Button variant="primary" href="#orcamento">
              {t('localizacao.cta')}
            </Button>
          </motion.div>

          {/* ── Mapa ── */}
          <motion.div
            className="loc__mapa-wrap"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: '-60px' }}
          >
            <iframe
              title="Localização do estúdio"
              src="https://maps.google.com/maps?q=Alameda+Terracota+215+Sao+Paulo+SP+Brasil&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

        </div>

      </div>
    </section>
  )
}

export default Localizacao

