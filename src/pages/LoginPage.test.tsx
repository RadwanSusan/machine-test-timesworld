import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import LoginPage from './LoginPage'
import { renderWithProviders } from '../test/testUtils'

describe('LoginPage', () => {
  it('rejects weak passwords', async () => {
    const user = userEvent.setup()

    renderWithProviders(
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/home" element={<div>Home Screen</div>} />
      </Routes>,
      { routerProps: { initialEntries: ['/'] } },
    )

    await user.type(screen.getByLabelText(/username or email/i), 'danal')
    await user.type(screen.getByLabelText(/^password$/i), 'weakpass')
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    expect(
      screen.getByText(
        /Password must be at least 8 characters long and include 1 uppercase letter, 1 number, and 1 symbol\./i,
      ),
    ).toBeInTheDocument()
  })

  it('redirects to home when credentials are valid', async () => {
    const user = userEvent.setup()

    renderWithProviders(
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/home" element={<div>Home Screen</div>} />
      </Routes>,
      { routerProps: { initialEntries: ['/'] } },
    )

    await user.type(screen.getByLabelText(/username or email/i), 'danal')
    await user.type(screen.getByLabelText(/^password$/i), 'Strong@123')
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    expect(await screen.findByText('Home Screen')).toBeInTheDocument()
  })
})
