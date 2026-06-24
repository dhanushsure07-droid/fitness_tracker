import { useState, useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useApp } from '../context/AppContext'
import Icon from '../components/Icon'
import { today } from '../utils/constants'

export default function Goals() {
  const { workouts, goals, setGoals } = useApp()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState({ ...goals })

  const save = () => { setGoals(draft); setEditing(false) }
  const cancel = () => { setDraft({ ...goals }); setEditing(false) }

  const now = new Date()
  const weekAgo = new Date(now); weekAgo.setDate(weekAgo.getDate() - 7)

  const weekWorkouts = useMemo(() => workouts.filter(w => new Date(w.date) >= weekAgo), [workouts])
  const weekCals     = useMemo(() => weekWorkouts.reduce((s, w) => s + w.calories, 0), [weekWorkouts])
  const weekMins     = useMemo(() => weekWorkouts.reduce((s, w) => s + w.duration, 0), [weekWorkouts])
  const todayCals    = useMemo(() => workouts.filter(w => w.date === today()).reduce((s, w) => s + w.calories, 0), [workouts])

  const goalDefs = [
    { id: 'weeklyWorkouts', label: 'Weekly Workouts',     desc: 'Sessions per week',    icon: '🏋️', current: weekWorkouts.length, color: 'var(--accent)', unit: 'sessions' },
    { id: 'weeklyCalories', label: 'Weekly Calorie Burn', desc: 'Calories burned/week', icon: '🔥', current: weekCals,            color: 'var(--accent2)', unit: 'kcal' },
    { id: 'dailyCalories',  label: 'Daily Calorie Goal',  desc: 'Calories burned today', icon: '⚡', current: todayCals,          color: 'var(--yellow)', unit: 'kcal' },
    { id: 'weeklyMinutes',  label: 'Weekly Active Time',  desc: 'Minutes/week',          icon: '⏱️', current: weekMins,           color: 'var(--accent3)', unit: 'min' },
  ]

  const monthData = useMemo(() => Array.from({ length: 4 }, (_, wi) => {
    const start = new Date(); start.setDate(start.getDate() - (3 - wi) * 7 - 6)
    const end   = new Date(); end.setDate(end.getDate() - (3 - wi) * 7)
    const ws = workouts.filter(w => { const d = new Date(w.date); return d >= start && d <= end })
    return { week: `W${wi + 1}`, Workouts: ws.length, Calories: ws.reduce((s, w) => s + w.calories, 0) }
  }), [workouts])

  return (
    <div className="page fade-up" style={{ maxWidth: 900 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 26, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>Goals</h1>
          <p style={{ color: 'var(--text2)', fontSize: 14 }}>Set and track your weekly & daily fitness targets</p>
        </div>
        {editing ? (
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-primary" style={{ width: 'auto', padding: '10px 20px', fontSize: 14 }} onClick={save}><Icon name="save" size={15} /> Save Goals</button>
            <button className="btn btn-ghost" style={{ padding: '10px 16px', fontSize: 14 }} onClick={cancel}>Cancel</button>
          </div>
        ) : (
          <button className="btn btn-ghost" style={{ padding: '10px 18px', fontSize: 14 }} onClick={() => setEditing(true)}>
            <Icon name="edit" size={15} /> Edit Goals
          </button>
        )}
      </div>

      {/* Goal cards */}
      <div className="goals-grid" style={{ marginBottom: 24 }}>
        {goalDefs.map(g => {
          const target = goals[g.id]
          const pct    = Math.min(100, Math.round((g.current / target) * 100))
          const done   = g.current >= target
          return (
            <div key={g.id} className="card" style={{ borderColor: done ? 'rgba(0,229,160,.22)' : 'var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 28 }}>{g.icon}</span>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700 }}>{g.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text3)' }}>{g.desc}</div>
                  </div>
                </div>
                {done && <span className="badge" style={{ background: 'rgba(0,229,160,.1)', color: 'var(--accent)', border: '1px solid rgba(0,229,160,.2)' }}>✓ DONE</span>}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
                <div>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 38, color: g.color, lineHeight: 1 }}>
                    {g.current.toLocaleString()}
                  </span>
                  <span style={{ fontSize: 13, color: 'var(--text3)', marginLeft: 4 }}>{g.unit}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  {editing ? (
                    <input
                      type="number" min="1"
                      value={draft[g.id]}
                      onChange={e => setDraft(d => ({ ...d, [g.id]: parseInt(e.target.value) || 1 }))}
                      style={{ width: 90, padding: '7px 10px', fontSize: 14, textAlign: 'right' }}
                      aria-label={`Target for ${g.label}`}
                    />
                  ) : (
                    <div style={{ fontSize: 13, color: 'var(--text3)' }}>
                      Target: <span style={{ color: 'var(--text)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{target.toLocaleString()}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="progress" style={{ marginBottom: 6 }}>
                <div className="progress-fill" style={{ width: `${pct}%`, background: done ? 'var(--accent)' : `linear-gradient(90deg, ${g.color}88, ${g.color})` }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 11, color: 'var(--text3)' }}>{pct}% complete</span>
                <span style={{ fontSize: 11, color: done ? 'var(--accent)' : 'var(--text3)' }}>
                  {done ? 'Goal achieved! 🎉' : `${(target - g.current).toLocaleString()} ${g.unit} to go`}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Trend chart */}
      <div className="card">
        <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>4-Week Trend</h3>
        <p style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 20 }}>Workouts & calories over the past month</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={monthData} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.04)" />
            <XAxis dataKey="week" tick={{ fill: '#8899AA', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#8899AA', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: '#161D26', border: '1px solid rgba(255,255,255,.07)', borderRadius: 8, fontSize: 12 }} />
            <Bar dataKey="Workouts" fill="#00E5A0" radius={[4,4,0,0]} />
            <Bar dataKey="Calories" fill="#4D9FFF" radius={[4,4,0,0]} />
            <Legend wrapperStyle={{ fontSize: 12, color: '#8899AA' }} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
