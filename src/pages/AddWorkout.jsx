import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Icon from '../components/Icon'
import { WORKOUT_TYPES, getWorkoutInfo, today, formatDuration } from '../utils/constants'

export default function AddWorkout() {
  const { addWorkout, updateWorkout } = useApp()
  const navigate = useNavigate()
  const location = useLocation()

  // editing = workout passed via router state
  const editing = location.state?.workout || null

  const blank = { type: 'running', duration: '', calories: '', date: today(), notes: '' }
  const [form, setForm] = useState(editing ? { ...editing, duration: String(editing.duration), calories: String(editing.calories) } : blank)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const set = (k, v) => {
    setForm(f => {
      const nf = { ...f, [k]: v }
      // Auto-estimate calories on type/duration change (only when adding new)
      if (!editing && (k === 'duration' || k === 'type')) {
        const info = getWorkoutInfo(k === 'type' ? v : nf.type)
        const dur = parseFloat(k === 'duration' ? v : nf.duration)
        if (dur > 0) nf.calories = String(Math.round(dur * info.met * 0.09))
      }
      return nf
    })
  }

  const submit = (e) => {
    e.preventDefault()
    setError('')
    const dur = parseInt(form.duration)
    const cal = parseInt(form.calories)
    if (!form.date) return setError('Please select a date.')
    if (!dur || dur <= 0) return setError('Duration must be a positive number.')
    if (!cal || cal <= 0) return setError('Calories must be a positive number.')

    const payload = { ...form, duration: dur, calories: cal }

    if (editing) {
      updateWorkout(payload)
      navigate('/history')
    } else {
      addWorkout(payload)
      setSuccess(true)
      setTimeout(() => { setSuccess(false); setForm(blank) }, 2500)
    }
  }

  const info = getWorkoutInfo(form.type)

  return (
    <div className="page page-sm fade-up">
      <div style={{ marginBottom: 26 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          {editing && (
            <button className="btn btn-ghost" style={{ padding: '7px 12px', fontSize: 13 }} onClick={() => navigate('/history')}>
              <Icon name="chevronL" size={15} /> Back
            </button>
          )}
          <h1 style={{ fontSize: 26, fontWeight: 700 }}>{editing ? 'Edit Workout' : 'Log Workout'}</h1>
        </div>
        <p style={{ color: 'var(--text2)', fontSize: 14 }}>Track your training session</p>
      </div>

      {success && (
        <div className="alert alert-success" style={{ marginBottom: 20 }} role="alert">
          <Icon name="check" size={16} color="var(--accent)" />
          Workout logged successfully! Keep it up! 🎉
        </div>
      )}

      {/* Workout type grid */}
      <div style={{ marginBottom: 20 }}>
        <label className="form-label" style={{ display: 'block', marginBottom: 10 }}>Workout Type</label>
        <div className="type-grid">
          {WORKOUT_TYPES.map(w => (
            <button
              key={w.id}
              type="button"
              onClick={() => set('type', w.id)}
              className={`type-btn${form.type === w.id ? ' selected' : ''}`}
              style={{
                borderColor: form.type === w.id ? w.color : undefined,
                background: form.type === w.id ? `${w.color}12` : undefined,
                color: form.type === w.id ? w.color : undefined,
              }}
            >
              <span style={{ fontSize: 22 }}>{w.icon}</span>
              <span style={{ fontSize: 12 }}>{w.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <form onSubmit={submit} noValidate>
          <div className="form-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div className="form-group">
              <label className="form-label">Duration (minutes) *</label>
              <input type="number" placeholder="45" value={form.duration} onChange={e => set('duration', e.target.value)} min="1" max="600" />
            </div>
            <div className="form-group">
              <label className="form-label">Calories Burned *</label>
              <input type="number" placeholder="320" value={form.calories} onChange={e => set('calories', e.target.value)} min="1" />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: 16 }}>
            <label className="form-label">Date *</label>
            <input type="date" value={form.date} onChange={e => set('date', e.target.value)} max={today()} />
          </div>

          <div className="form-group" style={{ marginBottom: 20 }}>
            <label className="form-label">Notes (optional)</label>
            <textarea placeholder="How did the session feel? Any PRs or observations?" value={form.notes} onChange={e => set('notes', e.target.value)} />
          </div>

          {/* Preview pill */}
          {form.duration && form.calories && (
            <div style={{
              background: `${info.color}08`, border: `1px solid ${info.color}22`,
              borderRadius: 12, padding: '14px 18px', marginBottom: 20,
              display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 22 }}>{info.icon}</span>
                <span style={{ fontWeight: 700, color: info.color }}>{info.label}</span>
              </div>
              <div style={{ display: 'flex', gap: 20 }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 18, color: 'var(--accent3)' }}>{formatDuration(parseInt(form.duration) || 0)}</div>
                  <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '.5px' }}>duration</div>
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 18, color: 'var(--accent2)' }}>{parseInt(form.calories) || 0}</div>
                  <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '.5px' }}>kcal</div>
                </div>
              </div>
            </div>
          )}

          {error && <div className="alert alert-error" style={{ marginBottom: 16 }}><Icon name="x" size={14} />{error}</div>}

          <div style={{ display: 'flex', gap: 12 }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              <Icon name="save" size={16} />
              {editing ? 'Save Changes' : `Log ${info.label}`}
            </button>
            {editing && (
              <button type="button" className="btn btn-ghost" style={{ flex: 1 }} onClick={() => navigate('/history')}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
