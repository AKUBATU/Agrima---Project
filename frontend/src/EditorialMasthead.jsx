import React from 'react'

// Fictional names and affiliations for the guest preview.
const editors = [
  ['Editor-in-Chief', 'Ratna Wulandari', 'Department of Agronomy, Universitas Tani Nusantara'],
  ['Managing Editor', 'Dimas Pratama', 'Center for Agricultural Research, Institut Pertanian Arunika'],
  ['Section Editors', 'Maya Lestari', 'Department of Soil Science, Universitas Bumi Lestari'],
  ['Editorial Assistants', 'Rizky Mahendra', 'Faculty of Agriculture, Universitas Cakrawala Tani'],
]

export default function EditorialMasthead() {
  return <main className="grid content-start gap-8 min-w-0">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Editorial Team</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">Editorial Masthead</h1>
    </div>
    {editors.map(([role, name, affiliation]) => (
      <section key={role} className="grid gap-4 p-6 ring-1 ring-inset ring-[#ccc]">
        <h2 className="display text-[28px] leading-8">{role}</h2>
        <p className="display text-xl leading-6">{name}</p>
        <p className="muted text-base leading-6">{affiliation}</p>
      </section>
    ))}
    <p className="muted">The names and affiliations in this preview are fictional.</p>
  </main>
}
