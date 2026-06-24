import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Icon from '../components/Icon'
import { getWorkoutInfo, WORKOUT_TYPES, formatDuration, formatDate } from '../utils/constants'

const PER_PAGE = 10

export default function WorkoutHistory() {
  const { workouts, deleteWorkout } = useApp()
  const navigate = useNavigate()

  const [filter, setFilter]   = useState('all')
  const [search, setSearch]   = useState('')
  const [sortBy, setSortBy]   = useState('date')
  const [page, setPage]       = useState(1)
  const [confirmId, setConfirmId] = useState(null)

  const filtered = useMemo(() => workouts
    .filter(w => filter === 'all' || w.type === filter)
    .filter(w => {
      if (!search) return true
      const q = search.toLowerCase()
      return getWorkoutInfo(w.type).label.toLowerCase().includes(q)
        || w.date.includes(q)
        || (w.notes || '').toLowerCase().includes(q)
    })
    .sort((a, b) => {
      if (sortBy === 'date')     return new Date(b.date) - new Date(a.date)
      if (sortBy === 'calories') return b.calories - a.calories
      if (sortBy === 'duration') return b.duration - a.duration
      return 0
    }), [workouts, filter, search, sortBy])

  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const paginated  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const totalCals  = filtered.reduce((s, w) => s + w.calories, 0)
  const totalMins  = filtered.reduce((s, w) => s + w.duration, 0)

  const changeSearch = (v) => { setSearch(v); setPage(1) }
  const changeFilter = (v) => { setFilter(v); setPage(1) }

  const handleEdit = (w) => navigate('/add', { state: { workout: w } })

  const handleDelete = (id) => { deleteWorkout(id); setConfirmId(null) }

  return (
    <div className="page fade-up" style={{ maxWidth: 1100 }}>
      {/* Header */}
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>Workout History</h1>
        <p style={{ color: 'var(--text2)', fontSize: 14 }}>{workouts.length} total sessions logged</p>
      </div>

      {/* Summary pills */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 18, flexWrap: 'wrap' }}>
        {[
          { label: 'Showing',        val: `${filtered.length} workouts`,              color: 'var(--text)' },
          { label: 'Total Calories', val: `${totalCals.toLocaleString()} kcal`,        color: 'var(--accent2)' },
          { label: 'Total Time',     val: formatDuration(totalMins),                   color: 'var(--accent3)' },
        ].map((s, i) => (
          <div key={i} className="card-sm" style={{ padding: '10px 16px' }}>
            <div style={{ fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: 2 }}>{s.label}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: s.color, fontWeight: 700 }}>{s.val}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          placeholder="Search workouts…"
          value={search}
          onChange={e => changeSearch(e.target.value)}
          style={{ maxWidth: 220, padding: '10px 14px', fontSize: 14 }}
          aria-label="Search workouts"
        />
        <select value={filter} onChange={e => changeFilter(e.target.value)} style={{ width: 'auto' }} aria-label="Filter by type">
          <option value="all">All Types</option>
          {WORKOUT_TYPES.map(w => <option key={w.id} value={w.id}>{w.icon} {w.label}</option>)}
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ width: 'auto' }} aria-label="Sort by">
          <option value="date">Sort: Latest</option>
          <option value="calories">Sort: Calories</option>
          <option value="duration">Sort: Duration</option>
        </select>
        <button className="btn btn-primary" style={{ marginLeft: 'auto', padding: '10px 18px', fontSize: 14 }} onClick={() => navigate('/add')}>
          <Icon name="add" size={15} /> <span className="btn-text-hide">New Workout</span>
        </button>
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="history-table-header">
          {['', 'Workout', 'Date', 'Duration', 'Calories', 'Actions'].map((h, i) => (
            <div key={i} style={{ fontSize: 11, fontWeight: 700, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '.6px' }}>{h}</div>
          ))}
        </div>

        {paginated.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 52, color: 'var(--text3)' }}>
            {workouts.length === 0
              ? <><p style={{ marginBottom: 14 }}>No workouts logged yet.</p><button className="btn btn-primary" style={{ width: 'auto' }} onClick={() => navigate('/add')}>Log Your First</button></>
              : 'No workouts match your search.'}
          </div>
        ) : paginated.map((w, i) => {
          const info = getWorkoutInfo(w.type)
          return (
            <div key={w.id} className="history-row">
              {/* Icon */}
              <div style={{ width: 34, height: 34, borderRadius: 8, background: `${info.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>{info.icon}</div>
              {/* Name */}
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{info.label}</div>
                {w.notes && <div style={{ fontSize: 11, color: 'var(--text3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 220 }}>{w.notes}</div>}
              </div>
              {/* Date */}
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text2)' }}>{formatDate(w.date)}</div>
              {/* Duration */}
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent3)' }}>{formatDuration(w.duration)}</div>
              {/* Calories */}
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent2)' }}>{w.calories} kcal</div>
              {/* Actions */}
              <div className="history-row-actions" style={{ display: 'flex', gap: 6 }}>
                <button className="btn btn-edit" onClick={() => handleEdit(w)} aria-label="Edit workout"><Icon name="edit" size={13} /></button>
                <button className="btn btn-danger" onClick={() => setConfirmId(w.id)} aria-label="Delete workout"><Icon name="trash" size={13} /></button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', alignItems: 'center', marginTop: 16 }}>
          <button className="btn btn-ghost" style={{ padding: '8px 14px' }} disabled={page === 1} onClick={() => setPage(p => p - 1)} aria-label="Previous page">
            <Icon name="chevronL" size={16} />
          </button>
          <span style={{ fontSize: 13, color: 'var(--text2)', padding: '0 8px' }}>{page} / {totalPages}</span>
          <button className="btn btn-ghost" style={{ padding: '8px 14px' }} disabled={page === totalPages} onClick={() => setPage(p => p + 1)} aria-label="Next page">
            <Icon name="chevronR" size={16} />
          </button>
        </div>
      )}

      {/* Delete modal */}
      {confirmId && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Confirm delete" onClick={() => setConfirmId(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Delete Workout?</h3>
            <p style={{ color: 'var(--text2)', fontSize: 14, marginBottom: 24 }}>This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: 12 }}>
              <button className="btn" style={{ flex: 1, background: 'var(--red)', color: '#fff', border: 'none', borderRadius: 'var(--r)' }} onClick={() => handleDelete(confirmId)}>Delete</button>
              <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setConfirmId(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
