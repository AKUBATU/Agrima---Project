import React from 'react'
import { editions } from '../../../data/articles'

export default function Archives() {
  return <main className="grid min-w-0 content-start gap-8">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Archive</p>
      <h1 className="display text-5xl leading-[50px]">Archives</h1>
    </div>
    <ul className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
      {editions.map(({ id, label }) => (
        <li key={id}>
          <a href={`#filter?edition=${id}`} className="panel block border border-[#ddd] p-6 hover:border-[#555] focus-visible:outline-2">
            <div aria-hidden="true" className="grid h-60 place-items-center bg-[#ccc]">Issue cover</div>
            <h2 className="mt-4 text-base font-bold leading-6">{label}</h2>
          </a>
        </li>
      ))}
    </ul>
  </main>
}
