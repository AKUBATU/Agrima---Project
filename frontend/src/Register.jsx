import React, { useEffect, useRef, useState } from 'react'

const regionNames = new Intl.DisplayNames(['en'], { type: 'region' })
const countries = `AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW`
  .split(' ').map(code => regionNames.of(code)).sort((a, b) => a.localeCompare(b, 'en'))

function Field({ label, required = true, type = 'text', ...props }) {
  return <label className="field min-w-0">
    {label}{required && ' *'}
    <input type={type} required={required} placeholder={label}
      pattern={required && type === 'text' ? '.*\\S.*' : undefined} {...props} />
  </label>
}

function Check({ children, ...props }) {
  return <label className="flex items-center gap-4 min-h-10 leading-6 cursor-pointer">
    <input type="checkbox" className="size-6 shrink-0 accent-[#333]" {...props} />
    {children}
  </label>
}

export function validatePasswords(form) {
  const { password, repeat } = form.elements
  repeat.setCustomValidity(repeat.value && repeat.value !== password.value ? 'Passwords do not match.' : '')
}

export function RegistrationForm({ submission = false }) {
  const [complete, setComplete] = useState(false)
  const heading = useRef(null)
  useEffect(() => {
    if (complete) heading.current.focus()
  }, [complete])

  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    validatePasswords(form)
    if (!form.reportValidity()) return
    form.reset()
    setComplete(true)
  }

  return complete ? <section className="panel p-6 grid justify-items-start gap-4">
      <h2 className="heading" ref={heading} tabIndex={-1}>Registration simulation complete</h2>
      <p>Your details passed validation. No account was created and no information was saved.</p>
      {submission && <a className="more" href="#login?next=submissions">Login with the demo account</a>}
      <a href="#home" className="action dark rounded-lg px-5 h-14">Back to Home</a>
      <button className="more" onClick={() => setComplete(false)}>Try again</button>
    </section> : <form className="grid gap-6" autoComplete="off" onSubmit={submit}
      onInput={event => validatePasswords(event.currentTarget)}>
      <p className="muted text-base leading-6">
        {submission && 'Create an account and log in before submitting a manuscript. '}
        * Required fields. This is a demo. Use sample data and a test password.
      </p>
      <h2 className="display text-[28px] leading-8">Profile</h2>
      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Given Name" name="givenName" />
        <Field label="Family Name" name="familyName" required={false} />
        <Field label="Affiliation" name="affiliation" placeholder="Institution / organization" />
        <label className="field min-w-0">Country *
          <select name="country" required defaultValue="">
            <option value="">Select country</option>
            {countries.map(country => <option key={country}>{country}</option>)}
          </select>
        </label>
      </div>
      <h2 className="display text-[28px] leading-8">Login</h2>
      <div className="grid sm:grid-cols-2 gap-6">
        <Field label="Email" name="email" type="email" placeholder="Email address" />
        <Field label="Username" name="username" />
        <Field label="Password" name="password" type="password" autoComplete="new-password" />
        <Field label="Repeat Password" name="repeat" type="password" autoComplete="new-password" />
      </div>
      <h2 className="display text-[28px] leading-8">Privacy Options</h2>
      <div className="flex items-center gap-4 min-h-10 leading-6">
        <input id="privacy-consent" name="privacy" type="checkbox" required
          className="size-6 shrink-0 accent-[#333]" aria-labelledby="privacy-text" />
        <span id="privacy-text">
          <label htmlFor="privacy-consent" className="cursor-pointer">Yes, I agree to have my data collected and stored according to the </label>
          <a href="#privacy-statement" target="_blank" rel="noopener noreferrer" className="underline"
            aria-label="Privacy Statement (opens in a new tab)">Privacy Statement</a>. *
        </span>
      </div>
      <Check name="notifications">Yes, I would like to be notified of new publications and announcements.</Check>
      <Check name="reviewer">Yes, I would like to be contacted with requests to review submissions to this journal.</Check>
      <h2 className="display text-[28px] leading-8">Reviewing Interests</h2>
      <Field label="Reviewing interests" name="interests" required={false}
        placeholder="Subject areas you can review, separated by commas" />
      <div className="flex items-center gap-4">
        <button className="action dark rounded-lg h-14 px-4">Register</button>
        <a href={submission ? '#login?next=submissions' : '#login'} className="action rounded-lg bg-white border border-[#ddd] h-[58px] px-4">Login</a>
      </div>
    </form>
}

export default function Register() {
  return <main className="grid content-start gap-8 min-w-0">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Account</p>
      <h1 className="display text-5xl leading-[50px]">Register</h1>
    </div>
    <RegistrationForm />
  </main>
}
