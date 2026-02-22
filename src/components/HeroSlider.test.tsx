import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import HeroSlider, { type HeroSlide } from './HeroSlider'
import { renderWithProviders } from '../test/testUtils'

const slides: HeroSlide[] = [
  { id: '1', title: 'Slide 1', image: '/slide-1.svg' },
  { id: '2', title: 'Slide 2', image: '/slide-2.svg' },
  { id: '3', title: 'Slide 3', image: '/slide-3.svg' },
]

describe('HeroSlider', () => {
  it('supports next, previous, and dot navigation', async () => {
    const user = userEvent.setup()

    renderWithProviders(<HeroSlider slides={slides} />)

    expect(screen.getByTestId('hero-main-image')).toHaveAttribute('alt', 'Slide 1')

    await user.click(screen.getByRole('button', { name: /next slide/i }))
    expect(screen.getByTestId('hero-main-image')).toHaveAttribute('alt', 'Slide 2')

    await user.click(screen.getByRole('button', { name: /previous slide/i }))
    expect(screen.getByTestId('hero-main-image')).toHaveAttribute('alt', 'Slide 1')

    await user.click(screen.getByRole('button', { name: /go to slide 3/i }))
    expect(screen.getByTestId('hero-main-image')).toHaveAttribute('alt', 'Slide 3')
  })
})
