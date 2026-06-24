import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Icon from '../components/Icon'

export default function Register() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', age: '', weight: '' })
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.name.trim() || !form.email.trim() || !form.password || !form.confirm)
      return setError('Please fill in all required fields.')
    if (form.password.length < 8) return setError('Password must be at least 8 characters.')
    if (form.password !== form.confirm) return setError('Passwords do not match.')
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    const users = JSON.parse(localStorage.getItem('ft_users') || '[]')
    if (users.find(u => u.email === form.email.toLowerCase().trim()))
      { setError('An account with this email already exists.'); setLoading(false); return }
    const newUser = {
      id: `u_${Date.now()}`,
      name: form.name.trim(),
      email: form.email.toLowerCase().trim(),
      password: btoa(form.password),
      age: form.age || 25,
      weight: form.weight || 70,
      createdAt: new Date().toISOString(),
    }
    localStorage.setItem('ft_users', JSON.stringify([...users, newUser]))
    setDone(true)
    await new Promise(r => setTimeout(r, 1000))
    login(newUser)
    navigate('/')
  }

  if (done) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
      <div style={{ textAlign: 'center' }} className="fade-up">
        <div style={{ width: 72, height: 72, background: 'rgba(0,229,160,.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
          <Icon name="check" size={32} color="var(--accent)" />
        </div>
        <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Account Created!</h2>
        <p style={{ color: 'var(--text2)' }}>Redirecting to your dashboard…</p>
      </div>
    </div>
  )

  const pwChecks = [
    { ok: form.password.length >= 8, label: '8+ chars' },
    { ok: /[A-Z]/.test(form.password), label: 'Uppercase' },
    { ok: /[0-9]/.test(form.password), label: 'Number' },
  ]

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', padding: '40px 16px' }}>
      <div style={{ position: 'absolute', top: '15%', right: '10%', width: 350, height: 350, background: 'radial-gradient(circle, rgba(77,159,255,.04) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 500 }} className="fade-up">
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
            <div style={{ width: 36, height: 36, background: 'var(--accent)', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17 }}>⚡</div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 24, letterSpacing: 2 }}>FITTRACK</span>
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 6 }}>Create your account</h1>
          <p style={{ color: 'var(--text2)' }}>Start tracking your fitness journey today</p>
        </div>

        <div className="card">
          <form onSubmit={submit} noValidate>
            <div className="form-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input placeholder="Alex Rivera" value={form.name} onChange={e => set('name', e.target.value)} autoComplete="name" />
              </div>
              <div className="form-group">
                <label className="form-label">Age</label>
                <input type="number" placeholder="25" value={form.age} onChange={e => set('age', e.target.value)} min="13" max="100" />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 14 }}>
              <label className="form-label">Email *</label>
              <input type="email" placeholder="you@example.com" value={form.email} onChange={e => set('email', e.target.value)} autoComplete="email" />
            </div>

            <div className="form-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
              <div className="form-group">
                <label className="form-label">Password *</label>
                <div style={{ position: 'relative' }}>
                  <input type={showPass ? 'text' : 'password'} placeholder="Min 8 chars" value={form.password} onChange={e => set('password', e.target.value)} style={{ paddingRight: 40 }} autoComplete="new-password" />
                  <button type="button" onClick={() => setShowPass(s => !s)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text3)', padding: 4, display: 'flex' }}>
                    <Icon name={showPass ? 'eyeoff' : 'eye'} size={14} />
                  </button>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Confirm *</label>
                <input type="password" placeholder="Repeat password" value={form.confirm} onChange={e => set('confirm', e.target.value)} autoComplete="new-password" />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 16 }}>
              <label className="form-label">Body Weight (kg) — for calorie estimates</label>
              <input type="number" placeholder="70" value={form.weight} onChange={e => set('weight', e.target.value)} min="30" max="300" />
            </div>

            {form.password && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
                {pwChecks.map((c, i) => (
                  <span key={i} style={{
                    fontSize: 11, padding: '3px 9px', borderRadius: 5,
                    background: c.ok ? 'rgba(0,229,160,.1)' : 'var(--surface2)',
                    color: c.ok ? 'var(--accent)' : 'var(--text3)',
                    border: `1px solid ${c.ok ? 'rgba(0,229,160,.2)' : 'var(--border)'}`,
                    fontFamily: 'var(--font-mono)',
                  }}>
                    {c.ok ? '✓' : '○'} {c.label}
                  </span>
                ))}
              </div>
            )}

            {error && <div className="alert alert-error" style={{ marginBottom: 14 }}><Icon name="x" size={14} />{error}</div>}

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Creating account…' : 'Create Account →'}
            </button>
          </form>
        </div>

        <p style={{ textAlign: 'center', color: 'var(--text2)', fontSize: 14, marginTop: 20 }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'none' }}>Sign in</Link>
        </p>
      </div>
    </div>
  )
}
