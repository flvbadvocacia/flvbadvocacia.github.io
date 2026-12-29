import { Link } from 'react-router-dom'
import { LOGO, APP_URL } from '../constants.js'
import { IconUser } from '../icons.jsx'

export default function Header() {
  return (
    <header className="header">
      <Link className="header__brand" to="/">
        <img className="logo" src={LOGO} alt="" width="40" />
        <span className="header__name">
          Fernandes, Lopes e Villas Bôas
          <small>Advocacia Especializada</small>
        </span>
      </Link>
      <nav className="header__nav" aria-label="Navegação principal">
        <a href="/#sobre">O escritório</a>
        <a href="/#areas">Áreas de atuação</a>
        <Link to="/blog">Blog</Link>
        <a href="/#contato">Contato</a>
        <a className="header__cliente" href={`${APP_URL}/cliente`} title="Área do Cliente">
          <IconUser width="18" height="18" />
          <span>Área do Cliente</span>
        </a>
      </nav>
    </header>
  )
}
