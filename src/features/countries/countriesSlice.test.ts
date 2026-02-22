import { describe, expect, it, vi } from 'vitest'
import { setupStore } from '../../app/store'
import { fetchCountriesApi } from './countriesApi'
import countriesReducer, {
  fetchCountries,
  initialCountriesState,
} from './countriesSlice'

vi.mock('./countriesApi', () => ({
  fetchCountriesApi: vi.fn(),
}))

const mockedFetchCountriesApi = vi.mocked(fetchCountriesApi)

describe('countriesSlice', () => {
  it('sets loading state on pending', () => {
    const action = fetchCountries.pending('request-id', undefined)
    const state = countriesReducer(initialCountriesState, action)

    expect(state.status).toBe('loading')
    expect(state.error).toBeNull()
  })

  it('normalizes and sorts data on fulfilled', async () => {
    mockedFetchCountriesApi.mockResolvedValue([
      { name: 'Zulu', region: 'Europe', flag: 'https://example.com/z.svg' },
      { name: '  Alpha  ', region: '', flag: 'https://example.com/a.svg' },
      { name: '', region: 'Asia', flag: 'https://example.com/x.svg' },
      { name: 'Bravo', region: 'Asia', flag: 'https://example.com/b.svg' },
      { name: 'NoFlag', region: 'Asia' },
    ])

    const store = setupStore()
    await store.dispatch(fetchCountries())

    const state = store.getState().countries

    expect(state.status).toBe('succeeded')
    expect(state.items).toEqual([
      { name: 'Alpha', region: 'Unknown', flag: 'https://example.com/a.svg' },
      { name: 'Bravo', region: 'Asia', flag: 'https://example.com/b.svg' },
      { name: 'Zulu', region: 'Europe', flag: 'https://example.com/z.svg' },
    ])
  })

  it('stores rejected error message', async () => {
    mockedFetchCountriesApi.mockRejectedValueOnce(new Error('network down'))

    const store = setupStore()
    await store.dispatch(fetchCountries())

    const state = store.getState().countries

    expect(state.status).toBe('failed')
    expect(state.error).toContain('network down')
  })
})
