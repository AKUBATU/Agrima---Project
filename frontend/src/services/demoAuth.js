// Public prototype only. This flag never grants access to protected data.
const key = 'agrima.demoLogin'
export const demo = { username: 'demo', password: 'agrima123' }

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
