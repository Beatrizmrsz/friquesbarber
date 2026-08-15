import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Experience } from './components/Experience'
import { Services } from './components/Services'
import { Kids } from './components/Kids'
import { RafaelInfante } from './components/RafaelInfante'
import { Reviews } from './components/Reviews'
import { Products } from './components/Products'
import { Loyalty } from './components/Loyalty'
import { Location } from './components/Location'
import { FinalCta } from './components/FinalCta'
import { Footer } from './components/Footer'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { MobileActionBar } from './components/MobileActionBar'

function App() {
  return (
    <div className="overflow-x-hidden bg-ink pb-16 sm:pb-0">
      <Header />
      <main>
        <Hero />
        <Experience />
        <Services />
        <Kids />
        <RafaelInfante />
        <Reviews />
        <Products />
        <Loyalty />
        <Location />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
      <MobileActionBar />
    </div>
  )
}

export default App
