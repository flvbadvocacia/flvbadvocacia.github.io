import { LOGO, APP_URL, WHATSAPP, INSTAGRAM, THREADS } from '../constants.js'
import { Link } from 'react-router-dom'
import { GA_ID, reabrirPreferencias } from '../analytics.js'
import { IconWhatsApp, IconMail, IconUser, IconInstagram, IconThreads } from '../icons.jsx'

export default function Footer() {
  return (
    <footer className="footer" id="contato">
      <div className="footer__top">
        <div className="footer__brand">
          <img className="logo" src={LOGO} alt="" width="64" />
          <p>
            Fernandes, Lopes e Villas Bôas
            <br />
            <small>Advocacia Especializada em Direito Militar</small>
          </p>
        </div>
        <div className="footer__col">
          <h4>Contato</h4>
          <a href={WHATSAPP} target="_blank" rel="noreferrer">
            <IconWhatsApp width="16" height="16" /> (21) 3923-5233
          </a>
          <a href="mailto:contato@flvbadvocacia.com.br">
            <IconMail width="16" height="16" /> contato@flvbadvocacia.com.br
          </a>
          <a href={`${APP_URL}/cliente`}>
            <IconUser width="16" height="16" /> Área do Cliente
          </a>
        </div>
        <div className="footer__col">
          <h4>Redes sociais</h4>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer">
            <IconInstagram width="16" height="16" /> Instagram
          </a>
          <a href={THREADS} target="_blank" rel="noreferrer">
            <IconThreads width="16" height="16" /> Threads
          </a>
        </div>
      </div>
      <p className="footer__legal">
        © {new Date().getFullYear()} Fernandes, Lopes e Villas Bôas — Advocacia Especializada.
        {' · '}
        <Link to="/privacidade">Política de Privacidade</Link>
        {GA_ID && (
          <>
            {' · '}
            <button type="button" className="link-botao" onClick={reabrirPreferencias}>
              Preferências de cookies
            </button>
          </>
        )}
      </p>
    </footer>
  )
}
