import React from 'react'
import { editions } from '../../../data/articles'

const monthName = new Intl.DateTimeFormat('en', { month: 'long', timeZone: 'UTC' })

export default function PublicationFrequency() {
  return <main className="grid min-w-0 content-start gap-8">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Journal Policy</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">Publication Frequency</h1>
    </div>
    <div className="rounded-xl border border-[#ddd] bg-white overflow-hidden">
      <table className="w-full table-fixed text-left leading-6">
        <caption className="sr-only">Three most recent sample issues</caption>
        <thead className="bg-[#f0f0f0] text-[13px] text-[#444]">
          <tr className="border-b border-[#ddd]">
            {['Issue', 'Month', 'Year'].map(label => <th key={label} scope="col" className="px-2 sm:px-4 py-4">{label}</th>)}
          </tr>
        </thead>
        <tbody>
          {editions.slice(0, 3).map(({ id, volume, issue, date, year }) => (
            <tr key={id} className="odd:bg-[#fafafa] border-b last:border-0 border-[#ddd]">
              <th scope="row" className="px-2 sm:px-4 py-4 font-normal">
                <a className="underline underline-offset-4" href={`#filter?edition=${id}`}>Vol. {volume} No. {issue}</a>
              </th>
              <td className="px-2 sm:px-4 py-4">{monthName.format(new Date(date))}</td>
              <td className="px-2 sm:px-4 py-4">{year}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p className="muted">Showing the three most recent sample issues. <a href="#archives" className="underline">View all issues in Archives</a></p>
  </main>
}
