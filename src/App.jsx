import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { WHATSAPP } from './constants.js'
import { IconWhatsApp } from './icons.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Blog from './pages/Blog.jsx'
import Post from './pages/Post.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/post/:slug" element={<Post />} />
        </Routes>
      </main>
      <Footer />

      {/* ===== WhatsApp flutuante ===== */}
      <a
        className="whats-float"
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        aria-label="Conversar no WhatsApp"
      >
        <IconWhatsApp width="28" height="28" />
      </a>
    </BrowserRouter>
  )
}
