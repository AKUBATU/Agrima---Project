import React from 'react'

const exampleAPC = 'Rp 1.500.000'
const charges = [
  ['Manuscript submission', 'Rp 0', 'No fee to submit a manuscript.'],
  ['Peer review', 'Rp 0', 'Includes review of revised manuscripts.'],
  ['Article publication', exampleAPC, 'One charge per accepted article.'],
]

export default function ArticleProcessingCharges() {
  return <main className="grid min-w-0 content-start gap-8">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Journal Policy</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">Article Processing Charges (APC)</h1>
    </div>
    <div className="grid gap-4 text-base leading-6">
      <p><strong>Sample fees for the Agrima demo.</strong> All amounts below are fictional and shown in Indonesian rupiah. This preview does not issue invoices or accept payments.</p>
      <p>In this example, authors submit their work and receive peer review free of charge. The publication fee applies only after the editor accepts the article.</p>
    </div>
    <div role="region" aria-label="Example fee schedule" tabIndex={0}
      className="overflow-x-auto rounded-xl border border-[#ddd] bg-white">
      <table className="w-full min-w-[580px] text-left leading-6">
        <caption className="sr-only">Sample charges in Indonesian rupiah</caption>
        <thead className="bg-[#f0f0f0] text-[13px] text-[#444]">
          <tr className="border-b border-[#ddd]">
            {['Charge', 'Fee', 'Notes'].map(label => <th key={label} scope="col" className="p-4">{label}</th>)}
          </tr>
        </thead>
        <tbody>
          {charges.map(([charge, fee, notes]) => (
            <tr key={charge} className="odd:bg-[#fafafa] border-b last:border-0 border-[#ddd]">
              <th scope="row" className="p-4 font-normal">{charge}</th>
              <td className="p-4 whitespace-nowrap tabular-nums">{fee}</td>
              <td className="p-4">{notes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <section className="panel grid gap-4 p-6 text-base leading-6">
      <h2 className="display text-[28px] leading-8">Fee information</h2>
      <p className="muted">Example total per accepted article: {exampleAPC}</p>
      <p>The fee covers copyediting, page layout and online publication. For example, a paper with three authors that goes through two rounds of revision would still have a single publication charge. The number of authors and revisions does not change the total.</p>
    </section>
    <p className="text-base leading-6">If the authors withdraw the manuscript before acceptance or the editor declines it, the example total is Rp 0. To see how the editorial team reaches a decision, read the <a className="underline" href="#peer-review-process">Peer Review Process</a>.</p>
  </main>
}
