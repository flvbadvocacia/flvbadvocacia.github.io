import { Link } from 'react-router-dom'
import { LOGO, WHATSAPP } from '../constants.js'
import { IconWhatsApp } from '../icons.jsx'
import { postsRecentes } from '../posts.js'

const AREAS = [
  {
    titulo: 'Reforma, reserva remunerada e incapacidade',
    texto:
      'Assessoria em processos de inspeção de saúde, reforma por incapacidade, passagem para a reserva remunerada, revisão de atos de reforma e reconhecimento dos direitos decorrentes.'
  },
  {
    titulo: 'Promoções e evolução na carreira',
    texto:
      'Defesa dos direitos relacionados a promoções, preterições, antiguidade, merecimento, cursos obrigatórios, interstícios, inclusão em quadros de acesso e progressão funcional.',
  },
  {
    titulo: 'Direitos e remuneração do militar',
    texto:
      'Revisão de soldo, adicionais, gratificações, auxílio-fardamento, auxílio-transporte, diferenças remuneratórias, cobrança de valores devidos e revisão de atos administrativos que impactem a remuneração.',
  },
  {
    titulo: 'Movimentação e atos de gestão de pessoal',
    texto:
      'Atuação em remoções, movimentações, transferências, designações, licenciamento, exclusão do serviço ativo e demais atos administrativos que afetem a carreira militar.',
  },
  {
    titulo: 'Processos administrativos militares',
    texto:
      'Defesa em sindicâncias, procedimentos administrativos, Conselhos de Disciplina, Conselhos de Justificação e recursos administrativos, assegurando o devido processo legal e a ampla defesa.',
  },
  {
    titulo: 'Pensionistas militares',
    texto:
      'Reconhecimento e revisão de pensões militares, habilitação de beneficiários, manutenção do benefício e defesa dos direitos previstos na legislação.',
  },
  {
    titulo: 'Concursos militares',
    texto:
      'Atuação na defesa dos direitos de candidatos a concursos militares, tanto no ingresso quanto ao longo de todas as fases do certame. Eliminações indevidas em qualquer etapa do concurso; Recursos administrativos e ações judiciais.',
  },
]

export default function Home() {
  return (
    <>
      {/* ===== Herói ===== */}
      <section className="hero" id="inicio">
        <div className="hero__inner">
          <div className="hero__texto">
          <p className="eyebrow eyebrow--light">Direito Militar · Rio de Janeiro</p>
          <h1>
            Defesa Especializada em Direito Militar
          </h1>
          <p className="hero__sub">
            Atuação exclusiva na defesa de militares da ativa, da reserva, reformados, temporários, candidatos a concursos militares e pensionistas, em processos administrativos e judiciais em todo o Brasil.
          </p>
          <div className="hero__actions">
            <a className="btn btn--prata" href={WHATSAPP} target="_blank" rel="noreferrer">
              <IconWhatsApp width="18" height="18" /> Fale com uma advogada
            </a>
            <a className="btn btn--ghost" href="#areas">
              Conheça as áreas de atuação
            </a>
          </div>
          </div>
          <img className="hero__logo" src={LOGO} alt="Logotipo FLVB: escudo com espada e balança da justiça" />
        </div>
        <div className="hero__braid" aria-hidden="true" />
      </section>

      {/* ===== Sobre / citação ===== */}
      <section className="sobre" id="sobre">
        <p className="eyebrow">Da caserna para a advocacia</p>
        <blockquote className="sobre__quote">
          <img className="logo" src={LOGO} alt="Escudo do escritório: espada e balança da justiça" width="84" />
          <p>
            Após 8 anos servindo à Força Aérea Brasileira como Oficiais de Serviços
            Jurídicos, nasceu no coração das amigas de turma e irmãs de arma Paola
            Fernandes, Jéssica Villas Bôas e Monique Desirée, Especialistas em Direito
            Militar, o desejo de fundar um escritório especializado em causas
            militares, com o propósito de honrar e melhor auxiliar aqueles com quem
            ombrearam durante os anos na caserna, zelando pelo seu acesso integral à
            justiça e garantia dos seus direitos.
          </p>
        </blockquote>
        <div className="sobre__socias">
          <div><strong>Paola Fernandes</strong><span>OAB/RJ 161.377 e OAB/DF 8844-6</span></div>
          <div><strong>Jéssica Villas Bôas</strong><span>OAB/RJ 172.374</span></div>
          <div><strong>Monique Desirée</strong><span>OAB/RJ 174.008 e OAB/DF 8852-6</span></div>
        </div>
      </section>

      {/* ===== Áreas de atuação ===== */}
      <section className="areas" id="areas">
        <p className="eyebrow">Áreas de atuação</p>
        <h2>Nossas áreas de atuação</h2>
        <div className="areas__grid">
          {AREAS.map((a) => (
            <article className="areas__card" key={a.titulo}>
              <h3>{a.titulo}</h3>
              <p>{a.texto}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ===== Blog ===== */}
      <section className="blog" id="blog">
        <p className="eyebrow">Blog</p>
        <div className="blog__head">
          <h2>Últimas notícias</h2>
          <Link className="blog__ver-todas" to="/blog">
            Ver todas as notícias →
          </Link>
        </div>
        <div className="blog__grid">
          {postsRecentes(6).map((p) => (
            <article className="blog__card" key={p.slug}>
              <time dateTime={p.data}>
                {new Date(p.data).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
              </time>
              <h3>{p.titulo}</h3>
              <p>{p.resumo}</p>
              <Link className="blog__card-link" to={`/blog/post/${p.slug}`}>
                Ler notícia completa →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* ===== Como funciona ===== */}
      <section className="passos">
        <p className="eyebrow eyebrow--light">Como funciona</p>
        <h2>Três passos até a sua defesa</h2>
        <ol className="passos__list">
          <li>
            <strong>Primeiro contato</strong>
            <p>Entre em contato pelo WhatsApp para agendar sua consulta.</p>
          </li>
          <li>
            <strong>Análise do caso</strong>
            <p>Estudamos o seu processo, a legislação militar aplicável e as chances reais de êxito, com transparência.</p>
          </li>
          <li>
            <strong>Acompanhamento contínuo</strong>
            <p>Você acompanha cada andamento do seu processo pela Área do Cliente, com acesso individual e seguro.</p>
          </li>
        </ol>
      </section>
    </>
  )
}
