import React from 'react'
import { RegistrationForm } from '../../../components/forms/RegistrationForm'

export default function Register() {
  return <main className="grid content-start gap-8 min-w-0">
    <div>
      <p className="caption text-[13px] leading-4 mb-2.5">Account</p>
      <h1 className="display text-5xl leading-[50px]">Register</h1>
    </div>
    <RegistrationForm />
  </main>
}
