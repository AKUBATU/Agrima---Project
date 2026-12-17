import React from 'react'

export default function CopyrightNotice() {
  return <main className="grid content-start gap-8 min-w-0">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Journal Policy</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">Copyright Notice</h1>
    </div>
    <article className="grid gap-8 rounded-xl bg-white border border-[#ddd] p-5 sm:p-8 text-base leading-6">
      <p><strong>Sample notice for the Agrima demo.</strong> This example illustrates how a journal might describe publication rights. It does not grant permission to reuse any work. In this example, authors retain copyright in their original text, figures, photographs and tables.</p>
      <p>Authors give Agrima permission to publish the accepted article in a journal issue, make it available online and preserve a copy in the journal archives. Before submission, all co-authors agree on the final manuscript and confirm that it may be published.</p>
      <p>Readers can check the license displayed on each article to see how they may share or adapt it. A photograph, map or dataset supplied by someone else may have separate terms. Check the credit line for that material and contact the rights holder if the intended use is unclear.</p>
      <p>When citing an article, include the authors, article title, journal name, publication year, volume and issue. Add the DOI or a stable link so readers can find the original. If you adapt a figure, identify the original source and describe what you changed.</p>
    </article>
  </main>
}
