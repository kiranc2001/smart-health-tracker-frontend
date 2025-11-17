import React, { createContext, useReducer, useEffect } from 'react'

const AuthContext = createContext()

const authReducer = (state, action) => {
  //console.log('Auth reducer action:', action.type, action.payload)  // Debug dispatch
  switch (action.type) {
    case 'LOAD':
      return { ...state, ...action.payload, loading: false }
    case 'LOGIN':
      localStorage.setItem('userId', action.payload.id)
      localStorage.setItem('user', JSON.stringify(action.payload.user))
      return { ...state, userId: action.payload.id, user: action.payload.user, loading: false }
    case 'LOGOUT':
      localStorage.removeItem('userId')
      localStorage.removeItem('user')
      return { ...state, userId: null, user: null, loading: false }
    default:
      return state
  }
}

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, { userId: null, user: null, loading: true })

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId')
    const storedUser = localStorage.getItem('user')
    //console.log('Auth load:', { storedUserId, hasStoredUser: !!storedUser })  // Debug load
    if (storedUserId) {
      dispatch({ type: 'LOAD', payload: { userId: storedUserId, user: storedUser ? JSON.parse(storedUser) : null } })
    } else {
      dispatch({ type: 'LOAD', payload: { loading: false } })
    }
  }, [])

  const login = (id, userData) => {
    //console.log('Auth login:', { id, userData })  // Debug login call
    dispatch({ type: 'LOGIN', payload: { id, user: userData } })
  }

  const logout = () => {
    dispatch({ type: 'LOGOUT' })
  }

  const value = { ...state, login, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export { AuthContext }