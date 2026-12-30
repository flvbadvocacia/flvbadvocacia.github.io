// Google Analytics 4 com consentimento (LGPD).
//
// O script do Google só é carregado depois que o visitante clica em "Aceitar"
// no aviso de cookies. Sem GA_ID preenchido, nada é carregado e o aviso
// nem aparece.

// Cole aqui o ID de medição do GA4 (formato G-XXXXXXXXXX).
export const GA_ID = 'G-9GS8WW274H'

const CHAVE = 'flvb-consentimento-cookies' // valores: 'aceito' | 'recusado'
export const EVENTO_REABRIR = 'flvb:preferencias-cookies'

let carregado = false

export function lerConsentimento() {
  try {
    return localStorage.getItem(CHAVE)
  } catch {
    return null
  }
}

export function salvarConsentimento(valor) {
  try {
    localStorage.setItem(CHAVE, valor)
  } catch {
    // navegação privada sem localStorage: vale só para esta visita
  }
  if (valor === 'aceito') carregarAnalytics()
  // Se recusou depois de ter aceito, recarrega para descarregar o script.
  else if (carregado) window.location.reload()
}

export function reabrirPreferencias() {
  window.dispatchEvent(new Event(EVENTO_REABRIR))
}

export function carregarAnalytics() {
  if (!GA_ID || carregado) return
  carregado = true

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  // As trocas de página do React Router são registradas pelo próprio GA4
  // ("Medição otimizada" → alterações de página por eventos de histórico).
  window.gtag('config', GA_ID)

  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
}

// Cliques em WhatsApp e e-mail viram eventos (marcar como "evento-chave" no GA).
function rastrearContatos(e) {
  if (!carregado || !window.gtag) return
  const link = e.target.closest?.('a[href]')
  if (!link) return
  const href = link.getAttribute('href')
  const origem = window.location.pathname

  if (href.startsWith('https://wa.me/')) {
    window.gtag('event', 'contato_whatsapp', { pagina: origem })
  } else if (href.startsWith('mailto:')) {
    window.gtag('event', 'contato_email', { pagina: origem })
  }
}

export function iniciarAnalytics() {
  if (!GA_ID) return
  document.addEventListener('click', rastrearContatos, true)
  if (lerConsentimento() === 'aceito') carregarAnalytics()
}
