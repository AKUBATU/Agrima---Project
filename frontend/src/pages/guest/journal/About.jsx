import React from 'react'
import { topics } from '../../../data/topics'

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
