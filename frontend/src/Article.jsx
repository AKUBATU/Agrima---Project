import React, { useState } from 'react'

export default function Article({ article }) {
  const [expanded, setExpanded] = useState(false)
  const { title, author, category, date, volume, issue, year, abstract } = article
  const published = new Date(date).toLocaleDateString('en-GB', { dateStyle: 'medium', timeZone: 'UTC' })
  return <article className="panel grid gap-4 p-6 border border-[#ddd]">
    <h3 className="display text-2xl leading-8"><a className="hover:underline" href={`#article-detail?id=${article.id}`}>{title}</a></h3>
    <p className="text-base leading-6">{author}</p>
    <p className="muted leading-6">{category} · Vol. {volume} No. {issue} ({year}) · Published {published}</p>
    <div className="flex gap-4 items-center">
      <a className="action dark p-4 leading-6" href={article.pdf} download>PDF</a>
      <button className="action border border-[#ddd] p-4 leading-6" aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}>{expanded ? 'Hide abstract' : 'Abstract'}</button>
    </div>
    {expanded && <p className="muted leading-6">{abstract}</p>}
  </article>
}
