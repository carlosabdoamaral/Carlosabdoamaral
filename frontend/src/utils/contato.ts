/** Monta um link mailto com assunto e corpo codificados. */
export function linkEmail(email: string, assunto: string, corpo = ''): string {
  const params = new URLSearchParams({ subject: assunto })
  if (corpo) params.set('body', corpo)
  return `mailto:${email}?${params.toString().replace(/\+/g, '%20')}`
}

/** Monta um link do WhatsApp com a mensagem pronta. */
export function linkWhatsapp(numero: string, mensagem = ''): string {
  const digitos = numero.replace(/\D/g, '')
  return `https://wa.me/${digitos}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ''}`
}

/** Aceita só URLs http(s) absolutas; o resto vira null. */
export function urlSegura(url: string | null | undefined): string | null {
  if (!url) return null
  try {
    const u = new URL(url)
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString() : null
  } catch {
    return null
  }
}
