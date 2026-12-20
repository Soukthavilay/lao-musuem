import { useEffect, useState } from 'react'
import { content } from './content.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Collection from './components/Collection.jsx'
import Visit from './components/Visit.jsx'
import Nearby from './components/Nearby.jsx'
import Footer from './components/Footer.jsx'

const STORAGE_KEY = 'museum-lang'

function initialLang() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'lo' || saved === 'en') return saved
  return 'lo'
}

export default function App() {
  const [lang, setLang] = useState(initialLang)
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  const toggleLang = () => setLang((l) => (l === 'lo' ? 'en' : 'lo'))

  return (
    <>
      <Header t={t} onToggleLang={toggleLang} />
      <main>
        <Hero t={t.hero} />
        <About t={t.about} />
        <Collection t={t.collection} />
        <Visit t={t.visit} />
        <Nearby t={t.nearby} />
      </main>
      <Footer t={t.footer} />
    </>
  )
}
