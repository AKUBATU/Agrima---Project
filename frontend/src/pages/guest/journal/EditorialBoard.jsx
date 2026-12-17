import React from 'react'
import { boardMembers } from '../../../data/editors'

export default function EditorialBoard() {
  return <main className="grid content-start gap-8 min-w-0">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Editorial Team</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">Editorial Board</h1>
    </div>
    <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {boardMembers.map(({ name, institution, country }) => (
        <li key={name} className="panel grid content-start gap-4 p-6">
          <div aria-hidden="true" className="grid h-40 place-items-center rounded-[10px] bg-[#e6e6e6] muted">
            [Photo placeholder]
          </div>
          <h2 className="display text-xl leading-6">{name}</h2>
          <p className="muted text-base leading-6">{institution}</p>
          <p className="muted text-base leading-6">{country}</p>
        </li>
      ))}
    </ul>
    <p className="muted">The names and affiliations in this preview are fictional.</p>
  </main>
}
