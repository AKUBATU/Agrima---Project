import React from 'react'
import { RegistrationForm } from '../../../components/forms/RegistrationForm'

export default function Submissions({ signedIn }) {
  return <main className="grid content-start gap-8 min-w-0">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Authors</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">Submissions</h1>
    </div>
    {signedIn ? <section className="panel p-6 grid justify-items-start gap-4">
      <h2 className="heading">Signed in to the demo</h2>
      <p className="text-base">Manuscript upload and submission are not available in this preview.</p>
      <a className="more" href="#focus-and-scope">Review the journal’s focus and scope →</a>
      <a className="action dark rounded-lg px-5 h-14" href="#home">Back to Home</a>
    </section> : <RegistrationForm submission />}
  </main>
}
