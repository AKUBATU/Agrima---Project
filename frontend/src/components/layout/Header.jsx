import React, { useState } from 'react'

export default function Header({ title, signedIn, onLogout }) {
  const [expanded, setExpanded] = useState(false)
  return <header className="bg-white border-b border-[#ccc]">
    <div className="wrap flex min-h-20 items-center justify-between flex-wrap py-3">
      <a className="logo" href="#home">Agrima</a>
      <button className="lg:hidden" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'Close' : 'Menu'}</button>
      <nav onClick={() => setExpanded(false)} className={expanded ? 'navigation' : 'navigation hidden lg:flex'}>
        <a href="#home" aria-current={title === 'Home' ? "page" : undefined}>Home</a>
        <a href="#filter" aria-current={title === 'Filter' ? "page" : undefined}>Filter</a>
        <a href="#archives" aria-current={title === 'Archives' ? "page" : undefined}>Archives</a>
        <a href="#about" aria-current={title === 'About the Journal' ? 'page' : undefined}>About</a>
        <a href="#search" aria-current={title === 'Search' ? 'page' : undefined}>Search</a>
        <a href="#register" aria-current={title === 'Register' ? 'page' : undefined}>Register</a>
        {signedIn ? <button onClick={onLogout}>Logout</button>
          : <a href="#login" aria-current={title === 'Login' ? 'page' : undefined}>Login</a>}
      </nav>
    </div>
  </header>
}
