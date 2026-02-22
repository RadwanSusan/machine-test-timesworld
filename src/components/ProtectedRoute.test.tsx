import { screen } from '@testing-library/react'
import { Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import ProtectedRoute from './ProtectedRoute'
import { renderWithProviders } from '../test/testUtils'

describe('ProtectedRoute', () => {
  it('redirects unauthenticated users to login', () => {
    renderWithProviders(
      <Routes>
        <Route path="/" element={<div>Login Screen</div>} />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <div>Home Screen</div>
            </ProtectedRoute>
          }
        />
      </Routes>,
      {
        routerProps: { initialEntries: ['/home'] },
      },
    )

    expect(screen.getByText('Login Screen')).toBeInTheDocument()
  })

  it('renders protected content for authenticated users', () => {
    renderWithProviders(
      <Routes>
        <Route path="/" element={<div>Login Screen</div>} />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <div>Home Screen</div>
            </ProtectedRoute>
          }
        />
      </Routes>,
      {
        preloadedState: {
          auth: {
            isAuthenticated: true,
            rememberMe: false,
          },
        },
        routerProps: { initialEntries: ['/home'] },
      },
    )

    expect(screen.getByText('Home Screen')).toBeInTheDocument()
  })
})
