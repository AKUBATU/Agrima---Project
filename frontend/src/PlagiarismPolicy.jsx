import React from 'react'

export default function PlagiarismPolicy() {
  return <main className="grid min-w-0 content-start gap-8">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Journal Policy</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">Plagiarism Policy</h1>
    </div>
    <article className="grid gap-8 rounded-xl border border-[#ddd] bg-white p-5 sm:p-8 text-base leading-6">
      <div className="grid gap-4">
        <p><strong>Sample policy for the Agrima demo.</strong> Authors should distinguish their original work from ideas, words and data drawn from other sources. Use quotation marks for exact wording and cite the source even when describing an idea in your own words.</p>
        <p>For example, if you adapt a table of rainfall measurements for a crop study, cite the original dataset in the caption. Explain which observations you selected and how you calculated the values in the new table.</p>
      </div>
      <div className="grid gap-4">
        <p>Tell the editor if the manuscript builds on your own published work. Cite the earlier publication and explain which research questions, field observations or analyses are new.</p>
        <p>If an editor identifies a passage that may lack attribution, the author can provide the source, clarify the overlap or submit a correction. The editor reviews that response before deciding whether the manuscript can proceed.</p>
      </div>
      <section className="grid gap-4 rounded-[10px] bg-[#f7f7f7] p-4 sm:p-6">
        <h2 className="display text-[28px] leading-8">Similarity-check information</h2>
        <p className="muted">Similarity-check tool: This demo does not scan manuscripts or generate reports.</p>
        <h3 className="muted font-medium">Similarity criteria and review procedure</h3>
        <p>Editors examine each match in context. A shared technical term, a quoted passage and an uncited paragraph call for different judgments. A similarity percentage alone cannot establish plagiarism. Editors compare the passages with their sources, check the citations and document their findings.</p>
      </section>
    </article>
  </main>
}
