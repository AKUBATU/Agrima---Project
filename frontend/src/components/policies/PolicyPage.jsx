import React from 'react'

export default function PolicyPage({ label, heading, sections }) {
  return <main className="grid content-start gap-8 min-w-0">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">{label}</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">{heading}</h1>
    </div>
    <article className="grid gap-8 rounded-xl bg-white border border-[#ddd] p-5 sm:p-8 text-base leading-6">
      {sections.map(({ title, paragraphs }) => (
        <section key={title} className="grid gap-4">
          <h2 className="display text-[28px] leading-8">{title}</h2>
          {paragraphs.map(text => <p key={text}>{text}</p>)}
        </section>
      ))}
    </article>
  </main>
}
