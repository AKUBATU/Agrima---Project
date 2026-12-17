import React from 'react'
import { topics } from '../../data/topics'
import { subjects } from '../../data/articles'
import { sidebarRoutes } from '../../routes/navigation'

export default function Home({ open, signedIn }) {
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
        {topics.map(({ title, summary }) => <article key={title} className="panel p-6 flex flex-col items-start gap-2">
          <h3 className="display text-[22px] leading-none">{title}</h3>
          <p className="muted leading-[21px]">{summary}</p>
          <a className="more" href={`#${sidebarRoutes[title]}`} aria-label={`Read more about ${title}`}>Read more →</a>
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
