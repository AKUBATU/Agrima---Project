import React, { useState } from 'react'

export function validateContactField(field) {
  field.setCustomValidity(field.value && !field.value.trim() ? 'Enter more than spaces.' : '')
}

export default function Contact() {
  const [complete, setComplete] = useState(false)

  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    for (const field of form.querySelectorAll('[required]')) validateContactField(field)
    if (!form.reportValidity()) return
    form.reset()
    setComplete(true)
  }

  return <main className="grid content-start gap-8 min-w-0">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">About</p>
      <h1 className="display text-5xl leading-[50px]">Contact</h1>
    </div>
    <section className="grid md:grid-cols-2 gap-6">
      <div className="grid content-start gap-4 min-w-0">
        <h2 className="display text-[28px] leading-8">Principal contact</h2>
        <address className="grid gap-4 justify-items-start not-italic text-base leading-6 muted">
          <p className="display text-xl leading-6 text-[#222]">Ratna Wulandari</p>
          <p>Department of Agronomy, Universitas Tani Nusantara</p>
          <p>Jl. Kebun Contoh No. 12, Bogor, Indonesia</p>
          <a className="underline break-all" href="mailto:editorial@agrima.example">editorial@agrima.example</a>
          <a className="underline" href="tel:+12025550142">+1 202 555 0142</a>
        </address>
      </div>
      <div className="grid place-items-center h-[264px] rounded-[10px] bg-[#ccc]">Map placeholder</div>
    </section>
    <form className="grid gap-6" onSubmit={submit} onInput={event => {
      validateContactField(event.target)
      setComplete(false)
    }}>
      <h2 className="display text-[28px] leading-8">Contact form</h2>
      <div className="grid sm:grid-cols-2 gap-6">
        <label className="field">Name
          <input required name="name" placeholder="Your name" />
        </label>
        <label className="field">Email
          <input required type="email" name="email" placeholder="Your email address" />
        </label>
      </div>
      <label className="field">Subject
        <input required name="subject" placeholder="Subject" />
      </label>
      <label className="field">Message
        <textarea required name="message" placeholder="Your message"
          className="min-h-[130px] resize-y bg-white border border-[#ccc] px-4 py-2" />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button className="action dark rounded-lg px-4 h-14">Send</button>
        <p className="muted" role="status">{complete
          ? 'Simulation complete. Your message passed validation and was not sent.'
          : 'Demo only. Contact details are fictional and messages are not sent.'}</p>
      </div>
    </form>
  </main>
}
