import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'

export const AUTH_STORAGE_KEY = 'tw_auth'

export interface AuthState {
  isAuthenticated: boolean
  rememberMe: boolean
}

interface LoginPayload {
  rememberMe: boolean
}

const fallbackAuthState: AuthState = {
  isAuthenticated: false,
  rememberMe: false,
}

const getSafeStorage = (): Storage | null => {
  if (typeof window === 'undefined') {
    return null
  }

  const candidate = window.localStorage as Partial<Storage> | undefined
  if (
    !candidate ||
    typeof candidate.getItem !== 'function' ||
    typeof candidate.setItem !== 'function' ||
    typeof candidate.removeItem !== 'function'
  ) {
    return null
  }

  return window.localStorage
}

const readAuthFromStorage = (): AuthState => {
  const storage = getSafeStorage()
  if (!storage) {
    return fallbackAuthState
  }

  try {
    const rawAuthState = storage.getItem(AUTH_STORAGE_KEY)
    if (!rawAuthState) {
      return fallbackAuthState
    }

    const parsed = JSON.parse(rawAuthState) as Partial<AuthState>
    if (parsed.isAuthenticated && parsed.rememberMe) {
      return {
        isAuthenticated: true,
        rememberMe: true,
      }
    }
  } catch {
    return fallbackAuthState
  }

  return fallbackAuthState
}

export const saveAuthToStorage = (authState: AuthState): void => {
  const storage = getSafeStorage()
  if (!storage) {
    return
  }

  storage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authState))
}

export const clearAuthStorage = (): void => {
  const storage = getSafeStorage()
  if (!storage) {
    return
  }

  storage.removeItem(AUTH_STORAGE_KEY)
}

const initialState: AuthState = readAuthFromStorage()

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<LoginPayload>) => {
      state.isAuthenticated = true
      state.rememberMe = action.payload.rememberMe
    },
    logout: (state) => {
      state.isAuthenticated = false
      state.rememberMe = false
    },
    hydrateAuthState: (state) => {
      const persistedState = readAuthFromStorage()
      state.isAuthenticated = persistedState.isAuthenticated
      state.rememberMe = persistedState.rememberMe
    },
  },
})

export const { login, logout, hydrateAuthState } = authSlice.actions

export const selectAuthState = (state: RootState): AuthState => state.auth
export const selectIsAuthenticated = (state: RootState): boolean =>
  state.auth.isAuthenticated

export default authSlice.reducer
