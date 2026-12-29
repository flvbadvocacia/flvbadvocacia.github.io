import { Link } from 'react-router-dom'
import { postsOrdenados } from '../posts.js'

export default function Blog() {
  const posts = postsOrdenados()
  return (
    <>
      <section className="blog-hero">
        <p className="eyebrow eyebrow--light">Blog</p>
        <h1>Notícias sobre Direito Militar</h1>
        <p className="blog-hero__sub">
          Artigos sobre reforma, pensões, promoções, concursos militares e processos administrativos.
        </p>
      </section>
      <section className="blog-lista">
        <div className="blog__grid">
          {posts.map((p) => (
            <article className="blog__card" key={p.slug}>
              <time dateTime={p.data}>
                {new Date(p.data).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
              </time>
              <h2>{p.titulo}</h2>
              <p>{p.resumo}</p>
              <Link className="blog__card-link" to={`/blog/post/${p.slug}`}>
                Ler notícia completa →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
