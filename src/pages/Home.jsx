import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Hero from './sections/Hero.jsx'
import Sobre from './sections/Sobre.jsx'
import Portfolio from './sections/Portfolio.jsx'
import Depoimentos from './sections/Depoimentos.jsx'
import Localizacao from './sections/Localizacao.jsx'
import Orcamento from './sections/Orcamento.jsx'

function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Portfolio />
        <Depoimentos />
        <Localizacao />
        <Orcamento />
      </main>
      <Footer />
    </>
  )
}

export default Home
