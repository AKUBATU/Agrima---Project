import React from 'react'

const sections = [
  ['Manuscript preparation', 'Use the editable Word template as a starting point. Replace all bracketed prompts and remove the sample instructions. Give the article a descriptive title, list authors in the agreed order and identify each author’s affiliation. Include an email address for the corresponding author.'],
  ['Article structure', 'Start with an abstract that summarizes the question, methods, main findings and conclusion. Add keywords below it. Organize the main text into Introduction, Materials and Methods, Results, Discussion and Conclusion. Number tables and figures in the order you cite them. Include units and explain abbreviations in each caption.'],
  ['References and citations', 'Use author and year for citations, for example (Author, 2025). List references alphabetically by first author. Include the year, title, publication details and DOI when available. Check that every citation has a matching entry and every entry is cited in the text.'],
]
const checklist = [
  'Title, author names and affiliations are complete.',
  'The abstract summarizes the study and includes keywords below it.',
  'Main text and section headings follow the template.',
  'Tables and figures have captions, and references match the citations.',
]

export function TemplateDownload({ compact = false }) {
  return <a download href={import.meta.env.BASE_URL + 'Agrima-Manuscript-Template.docx'}
    className={compact ? 'hover:underline' : 'action dark rounded-lg min-h-14 px-4 py-3 justify-self-start text-center text-sm'}>
    {compact ? 'Manuscript Template' : 'Download Manuscript Template'}
  </a>
}

export default function AuthorGuidelines() {
  return <main className="grid min-w-0 content-start gap-8">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">For Authors</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">Author Guidelines</h1>
    </div>
    <article className="grid gap-8 rounded-xl bg-white border border-[#ddd] p-5 sm:p-8 text-base leading-6">
      {sections.map(([title, text]) => <section key={title} className="grid gap-4">
        <h2 className="display text-[28px] leading-8">{title}</h2>
        <p>{text}</p>
      </section>)}
      <section aria-labelledby="checklist-title" className="grid gap-4">
        <h2 id="checklist-title" className="display text-[28px] leading-8">Formatting checklist</h2>
        {checklist.map(text => <label className="flex min-h-10 items-center gap-4 cursor-pointer text-sm leading-6" key={text}>
          <input type="checkbox" className="size-6 shrink-0 accent-[#333]" />
          {text}
        </label>)}
      </section>
      <TemplateDownload />
    </article>
  </main>
}
