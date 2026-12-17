import React from 'react'

export default function CopyrightStatement() {
  return <main className="grid content-start gap-8 min-w-0">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Journal Policy</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">Copyright Statement</h1>
    </div>
    <article className="grid gap-8 rounded-xl bg-white border border-[#ddd] p-5 sm:p-8 text-base leading-6">
      <p><strong>Sample statement for the Agrima demo.</strong> In this example, authors retain copyright in their original work. They give Agrima permission to publish and archive the article. The article identifies its authors, publication year and any material credited to other contributors.</p>
      <p>A published article would display its licence below this statement. Readers could follow the licence link to check whether they may share, translate or adapt the work and under what conditions. The badge shown here is a placeholder and grants no permissions.</p>
      <p>For example, a reader adapting a chart for a field guide would check the chart’s credit line and the article’s licence. If the licence permits that use, the reader would credit the authors, link to the source and describe any changes to the chart.</p>
      <div className="grid h-24 place-items-center rounded-[10px] bg-[#e6e6e6] text-sm leading-6 muted">
        [Licence badge]
      </div>
    </article>
  </main>
}
