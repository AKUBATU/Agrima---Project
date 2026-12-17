import React, { useEffect, useRef, useState } from 'react'
import Header from './components/layout/Header'
import Sidebar from './components/layout/Sidebar'
import Footer from './components/layout/Footer'
import { guestRoutes } from './routes/guestRoutes'
import { readDemoSession, saveDemoSession } from './services/demoAuth'

export default function App() {
  const [signedIn, setSignedIn] = useState(readDemoSession)
  const [storageError, setStorageError] = useState(false)

  function updateSession(active, remember) {
    setStorageError(!saveDemoSession(active, remember))
    setSignedIn(active)
  }

  function logout() {
    updateSession(false)
    window.location.hash = 'login'
  }

  const [hash, setHash] = useState(window.location.hash)
  const [page, search] = hash.slice(1).split('?')
  const requestedRoute = page.startsWith('about/') ? 'about' : page
  const route = Object.hasOwn(guestRoutes, requestedRoute) ? requestedRoute : 'home'
  const { title, component: Page } = guestRoutes[route]
  const params = Object.fromEntries(new URLSearchParams(search))
  useEffect(() => {
    const navigate = () => setHash(window.location.hash)
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  useEffect(() => {
    document.title = title + ' | Agrima'
    const target = page.startsWith('about/') || page === 'submit' ? document.getElementById(page) : null
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView()
    }
    else window.scrollTo(0, 0)
  }, [page, title])
  useEffect(() => {
    if (params.focus === 'search') document.getElementById('search')?.focus()
  }, [hash, params.focus])

  const modal = useRef(null)
  const [selection, setSelection] = useState('')
  function open(label) {
    setSelection(label)
    modal.current.showModal()
  }
  function login(remember) {
    updateSession(true, remember)
    if (params.next === 'submissions') window.location.hash = 'submissions'
  }

  const pageProps = {
    home: { open, signedIn },
    login: { signedIn, onLogin: login, onLogout: logout, storageError },
    submissions: { signedIn },
    filter: { params },
    search: { params },
    'article-detail': { id: params.id },
  }[route]

  return <div id="home">
    <Header title={title} signedIn={signedIn} onLogout={logout} />
    <div className="wrap">
      <div className="py-4 leading-6"><a href="#home">Home</a> / {['submissions', 'editorial-masthead', 'privacy-statement', 'contact'].includes(route) && <><a href="#about">About</a> / </>}{title}</div>
      <div className="layout grid gap-8 pt-6 pb-12">
        <Page key={route === 'search' ? hash : route === 'article-detail' ? params.id : route} {...pageProps} />
        <Sidebar open={open} route={route} />
      </div>
    </div>
    <Footer />
    <dialog ref={modal} aria-labelledby="dialog-title" className="m-auto p-7 rounded-xl max-w-[90vw] backdrop:bg-black/40">
      <h2 className="heading" id="dialog-title">{selection}</h2>
      <p className="my-5">This page is not available in the preview yet.</p>
      <button className="action dark px-6 py-3" onClick={() => modal.current.close()}>Close</button>
    </dialog>
  </div>
}
