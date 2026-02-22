export interface CountryApiItem {
  name?: unknown
  region?: unknown
  flag?: unknown
}

const COUNTRIES_ENDPOINT =
  'https://restcountries.com/v2/all?fields=name,region,flag'

export const fetchCountriesApi = async (
  signal?: AbortSignal,
): Promise<CountryApiItem[]> => {
  const response = await fetch(COUNTRIES_ENDPOINT, { signal })

  if (!response.ok) {
    throw new Error(`Failed to fetch countries (${response.status})`)
  }

  const payload = (await response.json()) as unknown

  if (!Array.isArray(payload)) {
    throw new Error('Unexpected countries response format')
  }

  return payload as CountryApiItem[]
}
