import React from 'react'

const sections = [
  {
    title: 'Information collected',
    paragraphs: [
      'This statement describes the Agrima frontend demo. Use fictional details and a test password when trying the registration form.',
      'Register and Submissions ask for your name, affiliation, country, email address, username and password. You can also choose whether to receive announcements or review invitations and list your reviewing interests.',
      'When you open this preview, your browser may contact Google Fonts to load the typefaces used on the page.',
    ],
  },
  {
    title: 'Use of personal information',
    paragraphs: [
      'The form checks required fields, the email format and whether both password entries match. These checks run in your browser. Agrima does not send the form to a registration service or create an account.',
      'The notification and reviewing options demonstrate the choices available to an author. Selecting them does not subscribe you to email updates or send your details to editors.',
      'Demo login uses a shared test account. The details you enter during registration cannot be used to sign in.',
    ],
  },
  {
    title: 'Data protection and retention',
    paragraphs: [
      'The demo clears the registration form after successful validation. Opening this statement in a new tab leaves the original form open, so anyone with access to that tab may still see unfinished entries.',
      'The app stores a sign-in flag in browser session storage, without your password. If you select Keep me logged in, the flag stays in local storage across browser sessions.',
      'Choose Logout to remove the flag. On a shared device, close any unfinished forms and check your browser’s autofill settings before leaving.',
    ],
  },
]

export default function PrivacyStatement() {
  return <main className="grid content-start gap-8 min-w-0">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Policy</p>
      <h1 className="display text-4xl sm:text-5xl sm:leading-[50px]">Privacy Statement</h1>
    </div>
    <article className="grid gap-8 rounded-xl bg-white border border-[#ddd] p-5 sm:p-8 text-base leading-6">
      {sections.map(({ title, paragraphs }) => (
        <section key={title} className="grid gap-4">
          <h2 className="display text-[28px] leading-8">{title}</h2>
          {paragraphs.map(text => <p key={text}>{text}</p>)}
        </section>
      ))}
    </article>
  </main>
}
