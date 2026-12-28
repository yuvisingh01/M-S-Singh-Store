import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { HoursSection } from './components/HoursSection'
import { PhotoGallery } from './components/PhotoGallery'
import { ReviewsSection } from './components/ReviewsSection'
import { SiteFooter } from './components/SiteFooter'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <PhotoGallery />
        <AboutSection />
        <HoursSection />
        <ReviewsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
