import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Icon from '../components/Icon'
import { seedWorkouts, generateId } from '../utils/constants'

export default function Login() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e?.preventDefault()
    setError('')
    if (!email || !password) return setError('Please fill in all fields.')
    setLoading(true)
    await new Promise(r => setTimeout(r, 700))
    const users = JSON.parse(localStorage.getItem('ft_users') || '[]')
    const user = users.find(u => u.email === email.toLowerCase().trim())
    if (!user) { setError('No account found with this email.'); setLoading(false); return }
    if (user.password !== btoa(password)) { setError('Incorrect password.'); setLoading(false); return }
    login(user)
    navigate('/')
  }

  const demoLogin = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    const demoUser = { id: 'demo_001', name: 'Alex Rivera', email: 'demo@fittrack.io' }
    // ensure demo workouts exist
    if (!localStorage.getItem(`ft_workouts_${demoUser.id}`)) {
      localStorage.setItem(`ft_workouts_${demoUser.id}`, JSON.stringify(seedWorkouts()))
    }
    login(demoUser)
    navigate('/')
  }

  return (
    <div className="auth-split" style={{ minHeight: '100vh', display: 'flex', background: 'var(--bg)' }}>
      {/* Form side */}
      <div className="auth-form-wrap" style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '48px 40px', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: '-80px', left: '-80px', width: 400, height: 400, background: 'radial-gradient(circle, rgba(0,229,160,.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-40px', right: '-40px', width: 280, height: 280, background: 'radial-gradient(circle, rgba(77,159,255,.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ width: '100%', maxWidth: 400 }} className="fade-up">
          {/* Logo */}
          <div style={{ marginBottom: 36 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <div style={{ width: 42, height: 42, background: 'var(--accent)', borderRadius: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>⚡</div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 30, letterSpacing: 2 }}>FITTRACK</span>
            </div>
            <h1 style={{ fontSize: 30, fontWeight: 700, marginBottom: 6 }}>Welcome back</h1>
            <p style={{ color: 'var(--text2)', fontSize: 15 }}>Sign in to continue your fitness journey</p>
          </div>

          <form onSubmit={submit} noValidate>
            <div className="form-group" style={{ marginBottom: 16 }}>
              <label className="form-label">Email</label>
              <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" />
            </div>

            <div className="form-group" style={{ marginBottom: 6 }}>
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  style={{ paddingRight: 44 }}
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setShowPass(s => !s)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text3)', padding: 4, display: 'flex' }}>
                  <Icon name={showPass ? 'eyeoff' : 'eye'} size={16} />
                </button>
              </div>
            </div>

            {error && <div className="alert alert-error" style={{ marginTop: 14, marginBottom: 4 }}><Icon name="x" size={14} />{error}</div>}

            <button type="submit" className="btn btn-primary btn-full" disabled={loading} style={{ marginTop: 18, marginBottom: 12 }}>
              {loading ? 'Signing in…' : 'Sign In →'}
            </button>
          </form>

          <div style={{ position: 'relative', margin: '18px 0', textAlign: 'center' }}>
            <div style={{ height: 1, background: 'var(--border)' }} />
            <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: 'var(--bg)', padding: '0 12px', color: 'var(--text3)', fontSize: 13 }}>or</span>
          </div>

          <button type="button" onClick={demoLogin} disabled={loading} className="btn btn-ghost btn-full" style={{ marginBottom: 24 }}>
            🚀 Try Demo Account
          </button>

          <p style={{ textAlign: 'center', color: 'var(--text2)', fontSize: 14 }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'none' }}>Create one</Link>
          </p>
        </div>
      </div>

      {/* Deco panel */}
      <div className="auth-deco" style={{ width: 400, background: 'var(--surface)', borderLeft: '1px solid var(--border)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 40px', gap: 20 }}>
        <div style={{ textAlign: 'center', marginBottom: 8 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 52, color: 'var(--accent)', lineHeight: 1.1 }}>TRACK.</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 52, color: 'var(--text)', lineHeight: 1.1 }}>IMPROVE.</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 52, color: 'var(--accent3)', lineHeight: 1.1 }}>ACHIEVE.</div>
        </div>
        {['Log workouts & track progress', 'Visualize your fitness data', 'Set and hit your goals', 'Monitor calories burned'].map((f, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 18px', background: 'var(--surface2)', borderRadius: 12, width: '100%', border: '1px solid var(--border)' }}>
            <span style={{ fontSize: 20 }}>{['🏆','📊','🎯','🔥'][i]}</span>
            <span style={{ color: 'var(--text2)', fontSize: 14, fontWeight: 500 }}>{f}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
