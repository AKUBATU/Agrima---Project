import React from 'react'

export const topics = [
  {
    id: 'focus-and-scope',
    title: 'Focus and Scope',
    summary: 'What the journal publishes and who it is written for.',
    text: 'Agrima welcomes field trials, farm surveys and reviews in agronomy, soil science, horticulture, agribusiness and water management. Studies should explain the local conditions behind their findings so readers can judge whether the results apply to their own farms or research sites.',
  },
  {
    id: 'peer-review',
    title: 'Peer Review Process',
    summary: 'How submitted manuscripts are assessed before publication.',
    text: 'Editors first check whether a submission fits the journal and describes its methods clearly. Reviewers then assess the study design, the evidence and the conclusions. Authors receive the reviewers’ comments and can explain their revisions before the editor makes a decision.',
  },
  {
    id: 'open-access',
    title: 'Open Access Statement',
    summary: 'How articles can be read, shared and cited.',
    text: 'Readers can browse issues, read abstracts and download PDFs without signing in. When citing an article, include its authors, title, journal name, volume, issue and publication year. Check the license on the article before reusing figures or tables.',
  },
]

function Topic({ topic }) {
  return <section id={`about/${topic.id}`} tabIndex={-1} className="scroll-mt-6">
    <h3 className="font-semibold mb-1">{topic.title}</h3>
    <p>{topic.text}</p>
  </section>
}

export default function About() {
  return <main className="grid content-start gap-8 min-w-0">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">About</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">About the Journal</h1>
    </div>
    <article className="grid gap-8 rounded-xl bg-white border border-[#ddd] p-5 sm:p-8 text-base leading-6">
      <div className="grid gap-4">
        <p>Agrima is an open-access, peer-reviewed journal of agricultural research. It connects researchers, students, extension workers and growers interested in how crops, soils, water and markets interact.</p>
        <p>Our articles explore practical questions. How does planting time affect rice yields? Can compost help soil retain moisture between rains? How much of the price of coffee reaches the farmer?</p>
        <p>Explore the <a className="underline" href="#archives">journal archives</a> by issue or <a className="underline" href="#filter">find articles</a> by subject, author or year.</p>
      </div>
      <section className="grid gap-4">
        <h2 className="display text-[28px] leading-8">Journal information</h2>
        <Topic topic={topics[0]} />
        <Topic topic={topics[1]} />
      </section>
      <section className="grid gap-4">
        <h2 className="display text-[28px] leading-8">Publication information</h2>
        <Topic topic={topics[2]} />
        <p className="muted text-sm">This preview uses sample journal policies and fictional articles.</p>
      </section>
    </article>
  </main>
}
