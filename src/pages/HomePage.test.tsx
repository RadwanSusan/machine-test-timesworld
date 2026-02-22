import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import HomePage from './HomePage'
import { renderWithProviders } from '../test/testUtils'

const buildCountry = (index: number, region: string) => ({
  name: `Country ${index}`,
  region,
  flag: `https://example.com/${index}.svg`,
})

describe('HomePage', () => {
  it('filters countries and supports load more pagination', async () => {
    const countries = [
      ...Array.from({ length: 6 }, (_, index) => buildCountry(index + 1, 'Asia')),
      ...Array.from({ length: 6 }, (_, index) =>
        buildCountry(index + 7, 'Europe'),
      ),
    ]

    const user = userEvent.setup()

    renderWithProviders(<HomePage />, {
      preloadedState: {
        auth: {
          isAuthenticated: true,
          rememberMe: false,
        },
        countries: {
          status: 'succeeded',
          error: null,
          items: countries,
        },
      },
    })

    expect(screen.getAllByTestId('country-card')).toHaveLength(8)

    await user.click(screen.getByRole('button', { name: /load more/i }))
    expect(screen.getAllByTestId('country-card')).toHaveLength(12)

    await user.click(screen.getByTestId('region-tab-Asia'))
    expect(screen.getAllByTestId('country-card')).toHaveLength(6)
    expect(screen.queryByRole('button', { name: /load more/i })).not.toBeInTheDocument()
  })
})
