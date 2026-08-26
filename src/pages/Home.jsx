import { lazy, Suspense } from 'react'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Hero from './sections/Hero.jsx'

const Sobre = lazy(() => import('./sections/Sobre.jsx'))
const Portfolio = lazy(() => import('./sections/Portfolio.jsx'))
const Depoimentos = lazy(() => import('./sections/Depoimentos.jsx'))
const Localizacao = lazy(() => import('./sections/Localizacao.jsx'))
const Orcamento = lazy(() => import('./sections/Orcamento.jsx'))

function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Suspense fallback={null}>
          <Sobre />
          <Portfolio />
          <Depoimentos />
          <Localizacao />
          <Orcamento />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

export default Home
