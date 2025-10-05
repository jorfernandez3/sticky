import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Card from './components/Card'

const features = [
  { title: 'Rápido', desc: 'PWA-like, carga instantánea y navegación fluida.' },
  { title: 'Minimal', desc: 'Interfaz limpia centrada en contenido.' },
  { title: 'Responsive', desc: 'Funciona en móvil y escritorio.' }
]

export default function App() {
  return (
    <div className="app">
      <Header />
      <main className="container">
        <Hero />

        <section className="features">
          {features.map((f) => (
            <Card key={f.title} title={f.title} description={f.desc} />
          ))}
        </section>
      </main>

      <footer className="footer">© {new Date().getFullYear()} MVP Minimal — Hecho con React + Vite</footer>
    </div>
  )
}
