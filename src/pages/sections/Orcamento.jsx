import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FaWhatsapp } from 'react-icons/fa'
import { FiLock } from 'react-icons/fi'
import SectionLabel from '@components/SectionLabel'
import { formatWhatsAppMessage, maskWhatsApp } from '@utils/formatWhatsApp'
import './Orcamento.css'

const INITIAL = {
  nome: '', email: '', whatsapp: '',
  estilo: '', local: '', tamanho: '', mensagem: '',
}

const Orcamento = () => {
  const { t } = useTranslation()
  const [form, setForm]       = useState(INITIAL)
  const [errors, setErrors]   = useState({})
  const [loading, setLoading] = useState(false)

  const campos   = t('orcamento.campos', { returnObjects: true })
  const estilos  = t('orcamento.campos.estiloOpcoes', { returnObjects: true })
  const tamanhos = t('orcamento.campos.tamanhoOpcoes', { returnObjects: true })

  const set = (field) => (e) => {
    const val = field === 'whatsapp' ? maskWhatsApp(e.target.value) : e.target.value
    setForm((f) => ({ ...f, [field]: val }))
    if (errors[field]) setErrors((err) => ({ ...err, [field]: false }))
  }

  const fieldClass = (key) => `orc__input${errors[key] ? ' orc__input--error' : ''}`

  const validate = () => {
    const required = ['nome', 'email', 'whatsapp', 'estilo', 'local', 'tamanho', 'mensagem']
    const next = {}
    required.forEach((k) => { if (!form[k].trim()) next[k] = true })
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    const msg = formatWhatsAppMessage(form)
    setTimeout(() => {
      window.open(`https://wa.me/5511994752850?text=${encodeURIComponent(msg)}`, '_blank')
      setLoading(false)
    }, 800)
  }

  return (
    <section className="orcamento section" id="orcamento">
      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <SectionLabel text={t('orcamento.label')} />
          <h2 className="orc__titulo">{t('orcamento.titulo')}</h2>
          <p className="orc__subtitulo">{t('orcamento.subtitulo')}</p>
        </motion.div>

        <motion.form
          className="orc__form"
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          viewport={{ once: true }}
        >
          {/* Linha 1: nome + email */}
          <div className="orc__row">
            <div className="orc__field">
              <label className="orc__label">{campos.nome}</label>
              <input className={fieldClass('nome')} type="text" placeholder={campos.nomePlaceholder} value={form.nome} onChange={set('nome')} />
            </div>
            <div className="orc__field">
              <label className="orc__label">{campos.email}</label>
              <input className={fieldClass('email')} type="email" placeholder={campos.emailPlaceholder} value={form.email} onChange={set('email')} />
            </div>
          </div>

          {/* Linha 2: whatsapp + estilo */}
          <div className="orc__row">
            <div className="orc__field">
              <label className="orc__label">{campos.whatsapp}</label>
              <input className={fieldClass('whatsapp')} type="tel" placeholder={campos.whatsappPlaceholder} value={form.whatsapp} onChange={set('whatsapp')} />
            </div>
            <div className="orc__field">
              <label className="orc__label">{campos.estilo}</label>
              <select className={fieldClass('estilo')} value={form.estilo} onChange={set('estilo')}>
                <option value="">{campos.estiloPlaceholder}</option>
                {estilos.map((op) => <option key={op} value={op}>{op}</option>)}
              </select>
            </div>
          </div>

          {/* Linha 3: local + tamanho */}
          <div className="orc__row">
            <div className="orc__field">
              <label className="orc__label">{campos.local}</label>
              <input className={fieldClass('local')} type="text" placeholder={campos.localPlaceholder} value={form.local} onChange={set('local')} />
            </div>
            <div className="orc__field">
              <label className="orc__label">{campos.tamanho}</label>
              <select className={fieldClass('tamanho')} value={form.tamanho} onChange={set('tamanho')}>
                <option value="">{campos.tamanhoPlaceholder}</option>
                {tamanhos.map((op) => <option key={op} value={op}>{op}</option>)}
              </select>
            </div>
          </div>

          {/* Mensagem */}
          <div className="orc__field orc__field--full">
            <label className="orc__label">{campos.mensagem}</label>
            <textarea className={fieldClass('mensagem')} rows={5} placeholder={campos.mensagemPlaceholder} value={form.mensagem} onChange={set('mensagem')} />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className={`orc__submit${loading ? ' orc__submit--loading' : ''}`}
            disabled={loading}
          >
            <FaWhatsapp size={18} />
            {loading ? t('orcamento.enviando') : t('orcamento.enviar')}
          </button>

          <p className="orc__aviso">
            <FiLock size={12} />
            {t('orcamento.aviso')}
          </p>

        </motion.form>
      </div>
    </section>
  )
}

export default Orcamento
