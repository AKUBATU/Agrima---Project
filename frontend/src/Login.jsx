import React, { useState } from 'react'

// Public prototype only. This flag never grants access to protected data.
const key = 'agrima.demoLogin'
const demo = { username: 'demo', password: 'agrima123' }

export function readDemoSession() {
  try {
    return window.localStorage.getItem(key) === '1' || window.sessionStorage.getItem(key) === '1'
  } catch {
    return false
  }
}

export function saveDemoSession(active, remember = false) {
  try {
    window.localStorage.removeItem(key)
    window.sessionStorage.removeItem(key)
    if (active) {
      const storage = remember ? window.localStorage : window.sessionStorage
      storage.setItem(key, '1')
    }
    return true
  } catch {
    return false
  }
}

export function matchesDemo(username, password) {
  return username.trim() === demo.username && password === demo.password
}

export default function Login({ signedIn, onLogin, onLogout, storageError }) {
  const [visible, setVisible] = useState(false)
  const [error, setError] = useState('')
  const [help, setHelp] = useState(false)

  function submit(event) {
    event.preventDefault()
    const { username, password, remember } = event.currentTarget.elements
    if (!matchesDemo(username.value, password.value)) {
      setError('Incorrect username or password. Use the demo account below.')
      password.value = ''
      password.focus()
      return
    }
    onLogin(remember.checked)
  }

  return <main className="min-w-0 py-12">
    <section className="panel mx-auto max-w-[560px] p-5 sm:p-8">
      <h1 className="display text-5xl leading-[50px] mb-6">Login</h1>
      {signedIn ? <div className="grid gap-6 justify-items-start">
        <p role="status">You are signed in to the Agrima demo.</p>
        <a href="#home" className="action dark rounded-lg px-4 h-14">Back to Home</a>
        <button className="more" onClick={onLogout}>Logout</button>
      </div> : <form className="grid gap-6" onSubmit={submit} onInput={() => setError('')} autoComplete="off">
        <label className="field">Username
          <input name="username" required placeholder="Username" autoCapitalize="none" />
        </label>
        <div className="field">
          <label htmlFor="login-password">Password</label>
          <div className="relative">
            <input id="login-password" type={visible ? 'text' : 'password'} name="password"
              required placeholder="Password" className="pr-20!" />
            <button type="button" className="absolute inset-y-0 right-0 px-4 more"
              aria-controls="login-password" onClick={() => setVisible(!visible)}>
              {visible ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>
        <label className="flex min-h-10 gap-4 items-center cursor-pointer">
          <input name="remember" type="checkbox" className="size-6 accent-[#333]" />
          Keep me logged in
        </label>
        {error && <p role="alert">{error}</p>}
        <button className="action dark rounded-lg h-14 px-4 justify-self-start">Login</button>
        <div className="flex flex-wrap justify-between gap-3 leading-6">
          <a className="hover:underline" href="#register">Register</a>
          <button type="button" className="hover:underline" aria-expanded={help}
            onClick={() => setHelp(!help)}>Forgot your password?</button>
        </div>
      </form>}
      {storageError && <p className="mt-4" role="alert">Browser storage is unavailable. Session changes may be lost on reload.</p>}
    </section>
    {!signedIn && <div className="mx-auto max-w-[560px] mt-4 muted leading-6">
      <p>Demo only. Username: <strong>{demo.username}</strong> · Password: <strong>{demo.password}</strong></p>
      {help && <p role="status">Use the demo credentials above. Registration does not create an account and password reset emails are unavailable in this preview.</p>}
    </div>}
  </main>
}
