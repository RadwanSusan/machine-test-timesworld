import Card from 'react-bootstrap/Card'
import type { Country } from '../features/countries/countriesSlice'

interface CountryCardProps {
  country: Country
}

function CountryCard({ country }: CountryCardProps) {
  return (
    <Card className="country-card" data-testid="country-card">
      <Card.Body className="d-flex align-items-center gap-3 p-2 p-md-3">
        <div className="country-flag-wrap">
          <img src={country.flag} alt={`${country.name} flag`} className="country-flag" />
        </div>
        <div>
          <Card.Title as="h3" className="country-name mb-1">
            {country.name}
          </Card.Title>
          <Card.Text className="country-region mb-0">{country.region}</Card.Text>
        </div>
      </Card.Body>
    </Card>
  )
}

export default CountryCard
