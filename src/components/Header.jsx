import React from 'react'

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="brand">MVP</div>
        <nav className="nav">
          <a href="#features" className="nav-link">Características</a>
          <a href="#" className="nav-cta">Probar</a>
        </nav>
      </div>
    </header>
  )
}
