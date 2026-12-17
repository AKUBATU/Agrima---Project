import React from 'react'

export default function StatementPage({ title, children }) {
  return <main className="grid content-start gap-8 min-w-0">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Journal Policy</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">{title}</h1>
    </div>
    <article className="grid gap-8 rounded-xl bg-white border border-[#ddd] p-5 sm:p-8 text-base leading-6">
      {children}
      <div className="grid h-24 place-items-center rounded-[10px] bg-[#e6e6e6] text-sm leading-6 muted">
        [Licence badge]
      </div>
    </article>
  </main>
}
