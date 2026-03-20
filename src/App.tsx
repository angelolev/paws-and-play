import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ValueProps from './components/ValueProps'
import Products from './components/Products'
import Community from './components/Community'
import Footer from './components/Footer'

export default function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <div className="min-h-screen bg-background overflow-x-hidden transition-colors duration-300">
      <Navbar dark={dark} onToggleTheme={() => setDark(!dark)} />
      <main>
        <Hero />
        <ValueProps />
        <Products />
        <Community />
      </main>
      <Footer />
    </div>
  )
}
