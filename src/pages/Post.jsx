import { Link, useParams } from 'react-router-dom'
import { getPost } from '../posts.js'

export default function Post() {
  const { slug } = useParams()
  const post = getPost(slug)

  if (!post) {
    return (
      <section className="post post--vazio">
        <p className="eyebrow">Blog</p>
        <h1>Notícia não encontrada</h1>
        <p>O conteúdo que você procura não existe ou foi movido.</p>
        <Link className="blog__card-link" to="/blog">← Voltar para todas as notícias</Link>
      </section>
    )
  }

  return (
    <article className="post">
      <p className="eyebrow">Blog</p>
      <time dateTime={post.data}>
        {new Date(post.data).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
      </time>
      <h1>{post.titulo}</h1>
      <div className="post__corpo">
        {post.corpo.map((paragrafo, i) => (
          <p key={i}>{paragrafo}</p>
        ))}
      </div>
      <Link className="blog__card-link" to="/blog">← Voltar para todas as notícias</Link>
    </article>
  )
}
