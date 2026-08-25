export function formatWhatsAppMessage(fields) {
  return [
    '*SOLICITAÇÃO DE ORÇAMENTO*',
    '',
    `*Nome:* ${fields.nome}`,
    `*E-mail:* ${fields.email}`,
    `*WhatsApp:* ${fields.whatsapp}`,
    `*Estilo:* ${fields.estilo}`,
    `*Local no corpo:* ${fields.local}`,
    `*Tamanho:* ${fields.tamanho}`,
    `*Mensagem:* ${fields.mensagem}`,
  ].join('\n')
}

export function maskWhatsApp(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  if (digits.length <= 2)  return `(${digits}`
  if (digits.length <= 7)  return `(${digits.slice(0,2)}) ${digits.slice(2)}`
  if (digits.length <= 11) return `(${digits.slice(0,2)}) ${digits.slice(2,7)}-${digits.slice(7)}`
  return value
}
