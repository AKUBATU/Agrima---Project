import React from 'react'

const reviewers = [
  ['Intan Prameswari', 'Universitas Bumi Lestari', 'Indonesia'],
  ['Farid Iskandar', 'Institut Pertanian Seraya', 'Malaysia'],
  ['Narin Srisuk', 'Mekhala Agricultural College', 'Thailand'],
]

export default function ReviewerBoard() {
  return <main className="grid min-w-0 content-start gap-8">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Editorial Team</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">Reviewer Board</h1>
    </div>
    <div className="overflow-x-auto rounded-xl border border-[#ddd] bg-white"
      role="region" aria-label="Reviewer directory" tabIndex={0}>
      <table className="w-full min-w-[600px] table-fixed text-left leading-6">
        <caption className="sr-only">Reviewer names, affiliations and countries</caption>
        <thead className="bg-[#f0f0f0] text-[13px] text-[#444]">
          <tr className="border-b border-[#ddd]">
            <th scope="col" className="w-16 xl:w-1/4 p-4">No.</th>
            <th scope="col" className="p-4">Name</th>
            <th scope="col" className="p-4">Affiliation</th>
            <th scope="col" className="p-4">Country</th>
          </tr>
        </thead>
        <tbody>
          {reviewers.map(([name, affiliation, country], index) => (
            <tr key={name} className="odd:bg-[#fafafa] border-b last:border-0 border-[#ddd]">
              <td className="p-4">{index + 1}</td>
              <th scope="row" className="p-4 font-normal">{name}</th>
              <td className="p-4">{affiliation}</td>
              <td className="p-4">{country}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p className="muted">The names and affiliations in this preview are fictional.</p>
  </main>
}
