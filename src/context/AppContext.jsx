import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { DEFAULT_GOALS, seedWorkouts, generateId } from '../utils/constants'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ft_session')) || null }
    catch { return null }
  })
  const [workouts, setWorkouts] = useState([])
  const [goals, setGoalsState] = useState(DEFAULT_GOALS)

  /* Load workouts & goals when user changes */
  useEffect(() => {
    if (!user) { setWorkouts([]); return }
    const key = `ft_workouts_${user.id}`
    const stored = localStorage.getItem(key)
    if (stored) {
      try { setWorkouts(JSON.parse(stored)) } catch { setWorkouts([]) }
    } else {
      const seed = seedWorkouts()
      setWorkouts(seed)
      localStorage.setItem(key, JSON.stringify(seed))
    }
    const gKey = `ft_goals_${user.id}`
    const storedGoals = localStorage.getItem(gKey)
    if (storedGoals) {
      try { setGoalsState(JSON.parse(storedGoals)) } catch {}
    }
  }, [user])

  const saveWorkouts = useCallback((ws) => {
    setWorkouts(ws)
    if (user) localStorage.setItem(`ft_workouts_${user.id}`, JSON.stringify(ws))
  }, [user])

  const setGoals = useCallback((g) => {
    setGoalsState(g)
    if (user) localStorage.setItem(`ft_goals_${user.id}`, JSON.stringify(g))
  }, [user])

  /* Auth */
  const login = useCallback((userData) => {
    const session = { ...userData }
    delete session.password
    setUser(session)
    localStorage.setItem('ft_session', JSON.stringify(session))
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setWorkouts([])
    localStorage.removeItem('ft_session')
  }, [])

  /* CRUD */
  const addWorkout = useCallback((w) => {
    saveWorkouts([{ ...w, id: generateId(), createdAt: new Date().toISOString() }, ...workouts])
  }, [workouts, saveWorkouts])

  const updateWorkout = useCallback((updated) => {
    saveWorkouts(workouts.map(w => w.id === updated.id ? updated : w))
  }, [workouts, saveWorkouts])

  const deleteWorkout = useCallback((id) => {
    saveWorkouts(workouts.filter(w => w.id !== id))
  }, [workouts, saveWorkouts])

  return (
    <AppContext.Provider value={{
      user, login, logout,
      workouts, addWorkout, updateWorkout, deleteWorkout,
      goals, setGoals,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
