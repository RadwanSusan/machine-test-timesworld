import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { RootState } from '../../app/store'
import { fetchCountriesApi, type CountryApiItem } from './countriesApi'

export interface Country {
  name: string
  region: string
  flag: string
}

type CountriesStatus = 'idle' | 'loading' | 'succeeded' | 'failed'

export interface CountriesState {
  items: Country[]
  status: CountriesStatus
  error: string | null
}

export const initialCountriesState: CountriesState = {
  items: [],
  status: 'idle',
  error: null,
}

const normalizeCountry = (country: CountryApiItem): Country | null => {
  const name = typeof country.name === 'string' ? country.name.trim() : ''
  const regionRaw = typeof country.region === 'string' ? country.region.trim() : ''
  const flag = typeof country.flag === 'string' ? country.flag.trim() : ''

  if (!name || !flag) {
    return null
  }

  return {
    name,
    region: regionRaw || 'Unknown',
    flag,
  }
}

export const fetchCountries = createAsyncThunk<
  Country[],
  void,
  { rejectValue: string }
>('countries/fetchCountries', async (_, { rejectWithValue }) => {
  try {
    const rawCountries = await fetchCountriesApi()

    return rawCountries
      .map(normalizeCountry)
      .filter((country): country is Country => country !== null)
      .sort((countryA, countryB) => countryA.name.localeCompare(countryB.name))
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unable to fetch countries'
    return rejectWithValue(errorMessage)
  }
})

const countriesSlice = createSlice({
  name: 'countries',
  initialState: initialCountriesState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCountries.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchCountries.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
        state.error = null
      })
      .addCase(fetchCountries.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? 'Unable to fetch countries'
      })
  },
})

export const selectCountriesState = (state: RootState): CountriesState =>
  state.countries

export default countriesSlice.reducer
