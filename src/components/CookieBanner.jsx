import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { GA_ID, EVENTO_REABRIR, lerConsentimento, salvarConsentimento } from '../analytics.js'

export default function CookieBanner() {
  const [visivel, setVisivel] = useState(() => Boolean(GA_ID) && !lerConsentimento())

  useEffect(() => {
    const abrir = () => GA_ID && setVisivel(true)
    window.addEventListener(EVENTO_REABRIR, abrir)
    return () => window.removeEventListener(EVENTO_REABRIR, abrir)
  }, [])

  if (!visivel) return null

  const escolher = (valor) => {
    salvarConsentimento(valor)
    setVisivel(false)
  }

  return (
    <div className="cookies" role="dialog" aria-live="polite" aria-label="Aviso de cookies">
      <p>
        Usamos cookies de análise (Google Analytics) para entender como o site é utilizado e
        melhorá-lo. Você pode aceitar ou recusar. Saiba mais na nossa{' '}
        <Link to="/privacidade">Política de Privacidade</Link>.
      </p>
      <div className="cookies__acoes">
        <button type="button" className="btn btn--ghost" onClick={() => escolher('recusado')}>
          Recusar
        </button>
        <button type="button" className="btn btn--prata" onClick={() => escolher('aceito')}>
          Aceitar
        </button>
      </div>
    </div>
  )
}
