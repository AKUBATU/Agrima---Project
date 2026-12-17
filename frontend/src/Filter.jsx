import React, { useEffect, useState } from 'react'
import { articles, editions, subjects, filterArticles } from './articles'

const years = [...new Set(articles.map(a => a.year))].sort().reverse()

function Article({ article }) {
  const [expanded, setExpanded] = useState(false)
  const { title, author, category, date, volume, issue, year, abstract } = article
  const published = new Date(date).toLocaleDateString('en-GB', { dateStyle: 'medium', timeZone: 'UTC' })
  return <article className="panel grid gap-4 p-6 border border-[#ddd]">
    <h3 className="display text-2xl leading-8">{title}</h3>
    <p className="text-base leading-6">{author}</p>
    <p className="muted leading-6">{category} · Vol. {volume} No. {issue} ({year}) · Published {published}</p>
    <div className="flex gap-4 items-center">
      <a className="action dark p-4 leading-6" href={import.meta.env.BASE_URL + 'samples/' + date + '.pdf'} download>PDF</a>
      <button className="action border border-[#ddd] p-4 leading-6" aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}>{expanded ? 'Hide abstract' : 'Abstract'}</button>
    </div>
    {expanded && <p className="muted leading-6">{abstract}</p>}
  </article>
}

export default function Filter({ params }) {
  const { q = '', category = '', year = '', sort = '', edition = '' } = params
  const selected = editions.find(item => item.id === edition)
  const [query, setQuery] = useState(q)
  useEffect(() => setQuery(q), [q])
  const results = filterArticles(params)
  function apply(change) {
    const search = new URLSearchParams()
    for (const [key, value] of Object.entries({ q: query.trim(), category, year, sort, edition, ...change })) {
      if (value) search.set(key, value)
    }
    window.location.hash = search.size ? 'filter?' + search : 'filter'
  }
  return <main className="grid content-start gap-8 min-w-0">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Articles</p>
      <h1 className="display text-5xl leading-[50px]">Filter</h1>
    </div>
    <form className="grid gap-6" onSubmit={event => { event.preventDefault(); apply() }}>
      <div className="flex items-end gap-4">
        <label className="field flex-1 min-w-0">Search
          <input type="search" id="search" placeholder="Search by title, author, or keyword"
            value={query} onChange={event => setQuery(event.target.value)} />
        </label>
        <button className="action dark h-14 px-4">Search</button>
      </div>
      {edition && <div className="flex flex-wrap gap-4 items-center">
        <a className="underline" href="#archives">Archives</a>
        <span>{selected?.label || 'Unknown issue'}</span>
        <button type="button" className="more" onClick={() => apply({ edition: '' })}>Remove issue ×</button>
      </div>}
      <fieldset className="min-w-0">
        <legend className="mb-2 leading-[17px]">Category</legend>
        <div className="flex flex-wrap gap-2 items-center">
          {['', ...subjects.map(([name]) => name)].map(name =>
            <button key={name} type="button" aria-pressed={name === category}
              className={'action px-4 ' + (name === category ? 'dark h-14' : 'bg-white border border-[#ddd] h-[58px]')}
              onClick={() => apply({ category: name })}>{name || 'All'}</button>)}
        </div>
      </fieldset>
      <div className="grid sm:grid-cols-2 gap-6">
        <label className="field">Year
          <select value={selected?.year || year} onChange={e => apply({ year: e.target.value, edition: '' })}>
            <option value="">Select year</option>
            {years.map(y => <option key={y}>{y}</option>)}
          </select>
        </label>
        <label className="field">Sort by
          <select value={sort} onChange={e => apply({ sort: e.target.value })}>
            <option value="">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="title">Title A–Z</option>
          </select>
        </label>
      </div>
    </form>
    <div className="flex flex-wrap justify-between gap-3">
      <h2 aria-live="polite" className="display text-[28px] leading-8">Results ({results.length} article{results.length === 1 ? '' : 's'} found)</h2>
      {(query || q || category || year || sort || edition) && <button className="more" onClick={() => { setQuery(''); window.location.hash = 'filter' }}>Reset filters</button>}
    </div>
    <div className="grid gap-4">
      {results.map(article => <Article key={article.date} article={article} />)}
      {!results.length && <p className="panel p-6">No articles match your search. Try another keyword or reset the filters.</p>}
    </div>
  </main>
}
