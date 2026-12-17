import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import Login, { readDemoSession, saveDemoSession } from './Login'
import Contact from './Contact'
import PrivacyStatement from './PrivacyStatement'
import ArticleDetail from './ArticleDetail'
import AuthorGuidelines, { TemplateDownload } from './AuthorGuidelines'
import PublicationFrequency from './PublicationFrequency'
import JournalIndexing from './JournalIndexing'
import OpenAccessStatement from './OpenAccessStatement'
import PlagiarismPolicy from './PlagiarismPolicy'
import ArticleProcessingCharges from './ArticleProcessingCharges'
import CopyrightStatement from './CopyrightStatement'
import CopyrightNotice from './CopyrightNotice'
import PublicationEthics from './PublicationEthics'
import PeerReviewProcess from './PeerReviewProcess'
import FocusAndScope from './FocusAndScope'
import ReviewerBoard from './ReviewerBoard'
import EditorialBoard from './EditorialBoard'
import EditorialMasthead from './EditorialMasthead'
import Submissions from './Submissions'
import Register from './Register'
import Search from './Search'
import About, { topics } from './About'
import Archives from './Archives'
import Filter from './Filter'
import { subjects } from './articles'
import './styles.css'

const sidebarRoutes = {
  'Online Submission': 'submissions',
  'Editorial Masthead': 'editorial-masthead',
  'Editorial Board': 'editorial-board',
  'Reviewer Board': 'reviewer-board',
  'Focus and Scope': 'focus-and-scope',
  'Peer Review Process': 'peer-review-process',
  'Publication Ethics': 'publication-ethics',
  'Copyright Notice': 'copyright-notice',
  'Copyright Statement': 'copyright-statement',
  APC: 'apc',
  'Plagiarism Policy': 'plagiarism-policy',
  'Open Access Statement': 'open-access-statement',
  'Journal Indexing': 'journal-indexing',
  'Publication Frequency': 'publication-frequency',
  'Author Guidelines': 'author-guidelines',
  'Contact Us': 'contact',
}

const groups = [
  ['Author Information', 'Author Guidelines', 'Online Submission', 'Manuscript Template'],
  ['Editorial Team', 'Editorial Masthead', 'Editorial Board', 'Reviewer Board', 'Contact Us'],
  ['Journal Policy', 'Focus and Scope', 'Peer Review Process', 'Publication Ethics', 'Copyright Notice', 'Copyright Statement', 'APC', 'Plagiarism Policy', 'Open Access Statement', 'Journal Indexing', 'Publication Frequency'],
]

function Header({ title, signedIn, onLogout }) {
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

function Sidebar({ open, route }) {
  return <aside className="grid gap-6 content-start leading-6">
    {groups.map(([title, ...links], index) =>
      <section key={title} className={'grid gap-2 p-4 ' + (index === 0 ? 'dark rounded-[10px]' : 'panel')}>
        <h2 className="caption">{title}</h2>
        {index === 0 && <a className="action bg-white text-[#222] h-14" href="#submissions">Start writing your paper now!</a>}
        {links.map(link => {
          if (link === 'Manuscript Template') return <TemplateDownload key={link} compact />
          const destination = sidebarRoutes[link]
          if (destination) {
            return <a key={link} className="hover:underline aria-[current=page]:underline"
              href={`#${destination}`} aria-current={route === destination ? 'page' : undefined}>{link}</a>
          }
          const topic = topics.find(item => item.title === link)
          return topic
            ? <a key={link} className="hover:underline" href={`#about/${topic.id}`}>{link}</a>
            : <button className="text-left hover:underline" key={link} onClick={() => open(link)}>{link}</button>
        })}
      </section>)}
    <section className="panel p-4 grid gap-2">
      <h2 className="caption">Visitor counter</h2>
      <p className="display text-[40px] leading-none">[1,234,567]</p>
      <p className="muted">Total visits</p>
    </section>
  </aside>
}

function Home({ open, signedIn }) {
  return <main className="grid gap-8 min-w-0">
    <div className="caption leading-10 text-[13px]">Home</div>
    <section className="grid gap-4 pb-10">
      <h1 className="display text-7xl sm:text-8xl leading-none">Agrima</h1>
      <p className="display muted text-2xl leading-8">[Full Journal Name]</p>
      <p className="muted text-xl leading-6">Open-access peer-reviewed journal</p>
      <div className="flex flex-wrap gap-3">
        <a href="#submissions" className="action dark h-14 w-[166px]">Submit a manuscript</a>
        <a href="#archives" className="action border border-[#ddd] bg-white h-14 w-[163px]">Browse archives</a>
      </div>
    </section>
    <section>
      <h2 className="heading mb-8">Subject areas</h2>
      <div className="subjects grid gap-4">
        {subjects.map(([name, description], index) => <a href={`#filter?category=${encodeURIComponent(name)}`} className="panel p-5 grid gap-2 leading-[17px]" key={name}>
          <span className="soft font-medium">0{index + 1}</span>
          <h3 className="display text-xl leading-[25px]">{name}</h3>
          <p className="muted">{description}</p>
        </a>)}
      </div>
    </section>
    <section className="section">
      <h2 className="heading">About the journal</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {topics.map(({ id, title, summary }) => <article key={title} className="panel p-6 flex flex-col items-start gap-2">
          <h3 className="display text-[22px] leading-none">{title}</h3>
          <p className="muted leading-[21px]">{summary}</p>
          <a className="more" href={sidebarRoutes[title] ? `#${sidebarRoutes[title]}` : `#about/${id}`} aria-label={`Read more about ${title}`}>Read more →</a>
        </article>)}
      </div>
    </section>
    <section className="section">
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <h2 className="heading">Announcements</h2>
        <button className="more" onClick={() => open('All announcements')}>All announcements →</button>
      </div>
      <div className="grid gap-3">
        {[1,2].map(id => <article className="panel px-6 py-5 flex items-center justify-between gap-3" key={id}>
          <div><h3 className="display text-[22px] leading-7 mb-1.5">[Announcement title]</h3>
          <p className="muted leading-[17px]">[Short announcement summary]</p></div>
          <span className="muted">[Date]</span>
        </article>)}
      </div>
    </section>
    <section id="submit" className="dark rounded-xl p-8 flex flex-wrap items-center justify-between gap-6">
      {signedIn ? <>
        <p className="text-base">You are signed in to the demo. Manuscript submission is not available yet.</p>
        <a className="action rounded-lg border px-6 py-4" href="#login">Demo account</a>
      </> : <>
        <div><h2 className="display text-[28px] leading-8 mb-1.5">Want to submit a manuscript?</h2>
          <p className="text-base leading-[19px]">Register or log in to submit and track your work.</p></div>
        <div className="flex gap-3 items-center">
          <a className="action bg-white text-[#222] rounded-lg px-6 py-4" href="#register">Register</a>
          <a className="action rounded-lg border px-6 py-4" href="#login">Login</a>
        </div>
      </>}
    </section>
  </main>
}

function App() {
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
  const route = page.startsWith('about/') ? 'about' : page
  const titles = { about: 'About the Journal', archives: 'Archives', filter: 'Filter', search: 'Search', register: 'Register', login: 'Login', submissions: 'Submissions', 'editorial-masthead': 'Editorial Masthead', 'editorial-board': 'Editorial Board', 'reviewer-board': 'Reviewer Board', 'privacy-statement': 'Privacy Statement', contact: 'Contact', 'focus-and-scope': 'Focus and Scope', 'peer-review-process': 'Peer Review Process', 'publication-ethics': 'Publication Ethics', 'copyright-notice': 'Copyright Notice', 'copyright-statement': 'Copyright Statement', apc: 'Article Processing Charges (APC)', 'plagiarism-policy': 'Plagiarism Policy', 'open-access-statement': 'Open Access Statement', 'journal-indexing': 'Journal Indexing', 'publication-frequency': 'Publication Frequency', 'author-guidelines': 'Author Guidelines', 'article-detail': 'Article Detail' }
  const title = Object.hasOwn(titles, route) ? titles[route] : 'Home'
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
  return <div id="home">
    <Header title={title} signedIn={signedIn} onLogout={logout} />
    <div className="wrap">
      <div className="py-4 leading-6"><a href="#home">Home</a> / {['submissions', 'editorial-masthead', 'privacy-statement', 'contact'].includes(route) && <><a href="#about">About</a> / </>}{title}</div>
      <div className="layout grid gap-8 pt-6 pb-12">
        {route === 'login' ? <Login signedIn={signedIn} onLogin={remember => {
            updateSession(true, remember)
            if (params.next === 'submissions') window.location.hash = 'submissions'
          }}
          onLogout={logout} storageError={storageError} />
          : route === 'contact' ? <Contact />
          : route === 'privacy-statement' ? <PrivacyStatement />
          : route === 'article-detail' ? <ArticleDetail key={params.id} id={params.id} />
          : route === 'author-guidelines' ? <AuthorGuidelines />
          : route === 'publication-frequency' ? <PublicationFrequency />
          : route === 'journal-indexing' ? <JournalIndexing />
          : route === 'open-access-statement' ? <OpenAccessStatement />
          : route === 'plagiarism-policy' ? <PlagiarismPolicy />
          : route === 'apc' ? <ArticleProcessingCharges />
          : route === 'copyright-statement' ? <CopyrightStatement />
          : route === 'copyright-notice' ? <CopyrightNotice />
          : route === 'publication-ethics' ? <PublicationEthics />
          : route === 'peer-review-process' ? <PeerReviewProcess />
          : route === 'focus-and-scope' ? <FocusAndScope />
          : route === 'reviewer-board' ? <ReviewerBoard />
          : route === 'editorial-board' ? <EditorialBoard />
          : route === 'editorial-masthead' ? <EditorialMasthead />
          : route === 'submissions' ? <Submissions signedIn={signedIn} />
          : route === 'register' ? <Register />
          : route === 'search' ? <Search key={hash} params={params} />
          : route === 'about' ? <About />
          : route === 'archives' ? <Archives />
          : route === 'filter' ? <Filter params={params} />
          : <Home open={open} signedIn={signedIn} />}
        <Sidebar open={open} route={route} />
      </div>
    </div>
    <footer className="bg-white border-t border-[#ccc]">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-6">
        <p>Published by [Publisher Name]</p><span className="logo">OJS / PKP logo</span>
      </div>
    </footer>
    <dialog ref={modal} aria-labelledby="dialog-title" className="m-auto p-7 rounded-xl max-w-[90vw] backdrop:bg-black/40">
      <h2 className="heading" id="dialog-title">{selection}</h2>
      <p className="my-5">This page is not available in the preview yet.</p>
      <button className="action dark px-6 py-3" onClick={() => modal.current.close()}>Close</button>
    </dialog>
  </div>
}

createRoot(document.getElementById('root')).render(<App />)
