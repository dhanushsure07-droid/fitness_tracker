import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useApp } from '../context/AppContext'
import Icon from '../components/Icon'
import { getWorkoutInfo, formatDuration, formatDate } from '../utils/constants'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px', fontSize: 12 }}>
      <p style={{ color: 'var(--text2)', marginBottom: 4 }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color, fontFamily: 'var(--font-mono)' }}>{p.name}: <strong>{p.value}</strong></p>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const { workouts } = useApp()
  const navigate = useNavigate()

  const now = new Date()
  const weekAgo = new Date(now); weekAgo.setDate(weekAgo.getDate() - 7)

  const weekWorkouts = useMemo(() => workouts.filter(w => new Date(w.date) >= weekAgo), [workouts])
  const totalCals = useMemo(() => workouts.reduce((s, w) => s + w.calories, 0), [workouts])
  const weekCals  = useMemo(() => weekWorkouts.reduce((s, w) => s + w.calories, 0), [weekWorkouts])
  const totalMins = useMemo(() => workouts.reduce((s, w) => s + w.duration, 0), [workouts])
  const activeDays = useMemo(() => new Set(weekWorkouts.map(w => w.date)).size, [weekWorkouts])

  const weeklyData = useMemo(() => Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i))
    const ds = d.toISOString().split('T')[0]
    const dayWs = workouts.filter(w => w.date === ds)
    return {
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      Calories: dayWs.reduce((s, w) => s + w.calories, 0),
      Minutes: dayWs.reduce((s, w) => s + w.duration, 0),
    }
  }), [workouts])

  const pieData = useMemo(() => {
    const t = {}
    workouts.forEach(w => { t[w.type] = (t[w.type] || 0) + 1 })
    return Object.entries(t).map(([type, count]) => ({
      name: getWorkoutInfo(type).label,
      value: count,
      color: getWorkoutInfo(type).color,
      icon: getWorkoutInfo(type).icon,
    })).sort((a, b) => b.value - a.value)
  }, [workouts])

  const recent = useMemo(() => [...workouts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5), [workouts])

  const stats = [
    { label: 'Total Workouts', value: workouts.length, sub: `${weekWorkouts.length} this week`, icon: 'trophy', color: 'var(--accent)', bg: 'rgba(0,229,160,.08)' },
    { label: 'Calories Burned', value: totalCals.toLocaleString(), sub: `${weekCals.toLocaleString()} this week`, icon: 'fire', color: 'var(--accent2)', bg: 'rgba(255,107,53,.08)' },
    { label: 'Total Duration', value: formatDuration(totalMins), sub: `${workouts.length} sessions total`, icon: 'clock', color: 'var(--accent3)', bg: 'rgba(77,159,255,.08)' },
    { label: 'Active Days', value: activeDays, sub: 'out of last 7 days', icon: 'chart', color: 'var(--yellow)', bg: 'rgba(255,217,61,.08)' },
  ]

  return (
    <div className="page fade-up">
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>Dashboard</h1>
        <p style={{ color: 'var(--text2)', fontSize: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="pulse-dot" style={{ display: 'inline-block', width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)' }} />
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
        </p>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {stats.map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-card-top" style={{ background: s.color }} />
            <div className="stat-icon" style={{ background: s.bg }}><Icon name={s.icon} size={18} color={s.color} /></div>
            <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="charts-grid" style={{ marginBottom: 20 }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700 }}>Weekly Activity</h3>
              <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2 }}>Calories & duration — past 7 days</p>
            </div>
            <span className="badge" style={{ background: 'rgba(0,229,160,.1)', color: 'var(--accent)', border: '1px solid rgba(0,229,160,.15)' }}>LIVE</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00E5A0" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00E5A0" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4D9FFF" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#4D9FFF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.04)" />
              <XAxis dataKey="day" tick={{ fill: '#8899AA', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#8899AA', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="Calories" stroke="#00E5A0" strokeWidth={2} fill="url(#g1)" />
              <Area type="monotone" dataKey="Minutes" stroke="#4D9FFF" strokeWidth={2} fill="url(#g2)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Workout Mix</h3>
          <p style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 14 }}>Distribution by type</p>
          {pieData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={140}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={42} outerRadius={65} paddingAngle={3} dataKey="value">
                    {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
                {pieData.slice(0, 5).map((d, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: 2, background: d.color, flexShrink: 0 }} />
                    <span style={{ fontSize: 12, color: 'var(--text2)', flex: 1 }}>{d.icon} {d.name}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{d.value}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: 32, color: 'var(--text3)' }}>No workouts yet</div>
          )}
        </div>
      </div>

      {/* Recent Workouts */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700 }}>Recent Workouts</h3>
          <button className="btn btn-ghost" style={{ padding: '7px 14px', fontSize: 12 }} onClick={() => navigate('/history')}>View All</button>
        </div>
        {recent.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 40, color: 'var(--text3)' }}>
            <p style={{ marginBottom: 14 }}>No workouts logged yet.</p>
            <button className="btn btn-primary" style={{ width: 'auto', padding: '10px 24px' }} onClick={() => navigate('/add')}>Log Your First Workout</button>
          </div>
        ) : recent.map((w, i) => {
          const info = getWorkoutInfo(w.type)
          return (
            <div key={w.id} style={{
              display: 'flex', alignItems: 'center', gap: 14, padding: '13px 8px',
              borderBottom: i < recent.length - 1 ? '1px solid var(--border)' : 'none',
              borderRadius: 8, transition: 'background .15s', cursor: 'default',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ width: 36, height: 36, borderRadius: 9, background: `${info.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{info.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{info.label}</div>
                <div style={{ fontSize: 12, color: 'var(--text3)' }}>{formatDate(w.date)}</div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent3)' }}>{formatDuration(w.duration)}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent2)' }}>{w.calories} kcal</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
