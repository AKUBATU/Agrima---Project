import React from 'react'

export default function JournalIndexing() {
  return <main className="grid min-w-0 content-start gap-8">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Journal Policy</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">Journal Indexing</h1>
    </div>
    <ul aria-label="Indexing logo placeholders" className="grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-4 gap-6">
      {Array.from({ length: 8 }, (_, index) => (
        <li key={index} className="grid h-40 place-items-center rounded-[10px] bg-[#e6e6e6] text-center text-sm leading-6 muted">
          [Indexing logo {index + 1}]
        </li>
      ))}
    </ul>
  </main>
}
