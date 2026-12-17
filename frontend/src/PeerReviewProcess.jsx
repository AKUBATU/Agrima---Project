import React from 'react'

const steps = [
  ['Manuscript Submission', 'Authors submit their manuscript, supporting files and contact details. They describe the research question, explain how the study fits the journal and disclose any conflicts of interest.'],
  ['Initial Editorial Screening', 'An editor checks the submission for completeness, relevance and clarity. The editor may request missing information, decline a paper outside the journal’s scope or invite reviewers with relevant expertise.'],
  ['Peer Review', 'Reviewers assess the study design, data analysis and conclusions. They identify strengths, explain any concerns and recommend changes to help the authors improve the paper.'],
  ['Revision', 'Authors revise the manuscript and respond to each reviewer comment. They explain what changed and why. The editor may ask the reviewers to assess the revised paper again.'],
  ['Final Decision', 'The editor considers the manuscript, reviewer reports and author responses. The editor then communicates the decision and its reasons to the authors. Accepted papers move to copyediting and production.'],
]

export default function PeerReviewProcess() {
  return <main className="grid min-w-0 content-start gap-8">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Journal Policy</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">Peer Review Process</h1>
    </div>
    <ol aria-label="Example peer review process" className="rounded-xl border border-[#ddd] bg-white p-4 sm:p-8">
      {steps.map(([title, description], index) => (
        <li key={title} className="flex gap-3 sm:gap-6 pb-6 last:pb-0">
          <div aria-hidden="true" className="flex flex-col items-center">
            <span className="dark grid size-9 sm:size-12 place-items-center rounded-lg text-base font-semibold">{index + 1}</span>
            {index < steps.length - 1 && <span className="w-px flex-1 -mb-6 bg-[#ddd]" />}
          </div>
          <div className="flex-1 rounded-[10px] bg-[#fafafa] p-4 sm:min-h-36">
            <h2 className="display text-2xl sm:text-[28px] leading-8 mb-2">{title}</h2>
            <p className="muted text-base leading-6">{description}</p>
          </div>
        </li>
      ))}
    </ol>
  </main>
}
