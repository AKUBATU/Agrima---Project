import React, { useRef, useState } from 'react'
import { articles, editionId } from '../../../data/articles'

function Citation({ text }) {
  const citation = useRef(null)
  const [status, setStatus] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Citation copied.')
    } catch {
      const selection = window.getSelection()
      if (selection && citation.current) {
        const range = document.createRange()
        range.selectNodeContents(citation.current)
        selection.removeAllRanges()
        selection.addRange(range)
      }
      setStatus('Automatic copying is unavailable. Copy the citation manually.')
    }
  }

  return <section className="panel p-6 grid gap-4">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h3 className="display text-[28px] leading-8">Cite as</h3>
      <button className="more text-sm" onClick={copy}>Copy citation</button>
    </div>
    <p ref={citation} className="select-all">{text}</p>
    <span role="status" className="empty:hidden text-sm muted">{status}</span>
  </section>
}

export default function ArticleDetail({ id }) {
  const article = articles.find(item => item.id === id)
  if (!article) return <main className="grid content-start justify-items-start gap-6">
    <h1 className="heading">Article not found</h1>
    <a className="underline" href="#filter">Browse all articles</a>
  </main>

  const { title, author, affiliation, abstract, category, keywords, date, year, volume, issue, pages, doi } = article
  const edition = `Vol. ${volume} No. ${issue} (${year})`
  const published = new Date(date).toLocaleDateString('en-GB', { dateStyle: 'medium', timeZone: 'UTC' })
  const citation = `${author}. ${title}. Agrima. ${edition}. Pages ${pages}. DOI: ${doi}`

  return <main className="grid min-w-0 content-start gap-8">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Article</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">Article Detail</h1>
    </div>
    <div className="grid items-start gap-8 text-base leading-6 xl:grid-cols-[minmax(0,1fr)_320px]">
      <article className="grid gap-6 min-w-0 wrap-anywhere">
        <h2 className="display text-4xl sm:text-5xl sm:leading-[50px]">{title}</h2>
        <p>{author}</p>
        <p className="muted">{affiliation}</p>
        <h3 className="display text-[28px] leading-8">Abstract</h3>
        <p>{abstract}</p>
        <p>Keywords: {keywords}, {category}</p>
        <p>DOI: {doi} (fictional)</p>
        <a className="action dark h-14 rounded-lg px-4 text-sm justify-self-start" href={article.pdf} download>Download PDF</a>
        <Citation text={citation} />
      </article>
      <section className="panel grid gap-6 p-6">
        <h2 className="display text-[28px] leading-8">Article information</h2>
        <p>Published: <time dateTime={date}>{published}</time></p>
        <p>Issue: <a className="underline" href={`#filter?edition=${editionId(article)}`}>{edition}</a></p>
        <p>Section: <a className="underline" href={`#filter?category=${encodeURIComponent(category)}`}>{category}</a></p>
        <p>Pages: {pages}</p>
        <p>Copyright: © {year} {author}</p>
        <p>Licence: <a className="underline" href="#copyright-statement">Sample statement</a></p>
      </section>
    </div>
  </main>
}
