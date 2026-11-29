import { useRoute, match } from './lib/router'
import { Navbar, Footer } from './components/Layout'
import Home from './pages/Home'
import Features from './pages/Features'
import Pricing from './pages/Pricing'
import About from './pages/About'
import Blog, { BlogPost } from './pages/Blog'
import Contact from './pages/Contact'
import DesignSystem from './pages/DesignSystem'
import NotFound from './pages/NotFound'

// 6 main pages (+ blog article, design system & 404)
function Page({ path, query }) {
  let m
  if (path === '/') return <Home />
  if (path === '/features') return <Features />
  if (path === '/pricing') return <Pricing query={query} />
  if (path === '/about') return <About />
  if (path === '/blog') return <Blog />
  if ((m = match('/blog/:slug', path))) return <BlogPost key={m.slug} slug={m.slug} />
  if (path === '/contact') return <Contact query={query} />
  if (path === '/design-system') return <DesignSystem />
  return <NotFound />
}

export default function App() {
  const { path, query } = useRoute()
  return (
    <>
      <Navbar path={path} />
      <main key={path + (query.plan || '')} className="animate-fade-in">
        <Page path={path} query={query} />
      </main>
      <Footer />
    </>
  )
}
