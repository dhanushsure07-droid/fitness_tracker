export const WORKOUT_TYPES = [
  { id: 'running',  label: 'Running',          icon: '🏃', color: '#00E5A0', met: 9.8 },
  { id: 'cycling',  label: 'Cycling',           icon: '🚴', color: '#4D9FFF', met: 7.5 },
  { id: 'gym',      label: 'Gym Workout',       icon: '🏋️', color: '#FF6B35', met: 6.0 },
  { id: 'yoga',     label: 'Yoga',              icon: '🧘', color: '#9B59F5', met: 3.0 },
  { id: 'swimming', label: 'Swimming',          icon: '🏊', color: '#FFD93D', met: 8.0 },
  { id: 'strength', label: 'Strength Training', icon: '💪', color: '#FF4757', met: 5.5 },
]

export const DEFAULT_GOALS = {
  weeklyWorkouts: 5,
  weeklyCalories: 2500,
  dailyCalories:  400,
  weeklyMinutes:  200,
}

export const getWorkoutInfo = (id) =>
  WORKOUT_TYPES.find(w => w.id === id) || WORKOUT_TYPES[0]

export const today = () => new Date().toISOString().split('T')[0]

export const formatDuration = (mins) => {
  if (!mins || mins <= 0) return '0m'
  if (mins < 60) return `${mins}m`
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return m > 0 ? `${h}h ${m}m` : `${h}h`
}

export const formatDate = (dateStr) => {
  if (!dateStr) return ''
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  })
}

export const generateId = () =>
  `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`

/** Seed 30 days of demo workouts */
export const seedWorkouts = () => {
  const types = WORKOUT_TYPES.map(w => w.id)
  const workouts = []
  for (let i = 29; i >= 0; i--) {
    if (Math.random() > 0.45) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const type = types[Math.floor(Math.random() * types.length)]
      const info = getWorkoutInfo(type)
      const duration = Math.floor(Math.random() * 60) + 20
      const calories = Math.round(duration * info.met * (0.07 + Math.random() * 0.04))
      workouts.push({
        id: generateId(),
        type,
        duration,
        calories,
        date: d.toISOString().split('T')[0],
        notes: '',
        createdAt: d.toISOString(),
      })
    }
  }
  return workouts
}
