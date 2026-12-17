import React, { useState } from 'react'
import Article from '../../../components/articles/Article'
import { filterArticles, subjects } from '../../../data/articles'

export default function Search({ params }) {
  const [error, setError] = useState('')
  const { q, author, category, from, to } = params
  const submitted = Boolean(q || author || category || from || to || params.all)
  const results = submitted ? filterArticles({ q, author, category, from, to }) : []

  function submit(event) {
    event.preventDefault()
    const query = new URLSearchParams()
    for (const [key, value] of new FormData(event.currentTarget)) {
      if (value.trim()) query.set(key, value.trim())
    }
    if (query.has('from') && query.has('to') && query.get('from') > query.get('to')) {
      setError('Date to must be on or after Date from.')
      event.currentTarget.elements.namedItem('to').focus()
      return
    }
    setError('')
    window.location.hash = 'search?' + (query.toString() || 'all=1')
  }

  return <main className="grid content-start gap-8 min-w-0">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Search</p>
      <h1 className="display text-5xl leading-[50px]">Search</h1>
    </div>
    <form role="search" className="panel grid gap-6 p-6" onSubmit={submit} onChange={() => setError('')}>
      <label className="field">Search
        <input name="q" type="search" placeholder="Search terms" defaultValue={q} />
      </label>
      <div className="grid sm:grid-cols-2 gap-6">
        <label className="field">Author
          <input name="author" placeholder="Author name" defaultValue={author} />
        </label>
        <label className="field">Section
          <select name="category" defaultValue={category}>
            <option value="">Select section</option>
            {subjects.map(([name]) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label className="field min-w-0">Date from
          <input name="from" type="date" defaultValue={from} />
        </label>
        <label className="field min-w-0">Date to
          <input name="to" type="date" defaultValue={to} aria-invalid={Boolean(error)} />
        </label>
      </div>
      {error && <p role="alert">{error}</p>}
      <div className="flex items-center gap-6">
        <button className="action dark h-14 px-4 rounded-lg">Search</button>
        {submitted && <a href="#search" className="more">Reset search</a>}
      </div>
    </form>
    <h2 className="display text-[28px] leading-8" aria-live="polite">
      Search results{submitted && ` (${results.length})`}
    </h2>
    {results.length ? <div className="grid gap-4">
      {results.map(article => <Article key={article.date} article={article} />)}
    </div> : <div className="grid gap-4 muted p-8 text-base leading-6">
      <p>No results to display.</p>
      <p>{submitted ? 'Try another keyword or a wider date range.' : 'Search results will appear here.'}</p>
    </div>}
  </main>
}
