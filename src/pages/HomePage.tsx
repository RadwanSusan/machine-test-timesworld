import { useEffect, useMemo, useState } from 'react'
import Alert from 'react-bootstrap/Alert'
import Button from 'react-bootstrap/Button'
import Col from 'react-bootstrap/Col'
import Row from 'react-bootstrap/Row'
import Spinner from 'react-bootstrap/Spinner'
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaYoutube } from 'react-icons/fa'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import slide1 from '../assets/slides/slide-1.svg'
import slide2 from '../assets/slides/slide-2.svg'
import slide3 from '../assets/slides/slide-3.svg'
import slide4 from '../assets/slides/slide-4.svg'
import CountryCard from '../components/CountryCard'
import HeroSlider, { type HeroSlide } from '../components/HeroSlider'
import RegionFilters from '../components/RegionFilters'
import {
  fetchCountries,
  selectCountriesState,
} from '../features/countries/countriesSlice'

const PAGE_SIZE = 8

const heroSlides: HeroSlide[] = [
  { id: 'slide-1', title: 'Slide 1', image: slide1 },
  { id: 'slide-2', title: 'Slide 2', image: slide2 },
  { id: 'slide-3', title: 'Slide 3', image: slide3 },
  { id: 'slide-4', title: 'Slide 4', image: slide4 },
]

const footerIcons = [FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube]

function HomePage() {
  const dispatch = useAppDispatch()
  const { items, status, error } = useAppSelector(selectCountriesState)

  const [selectedRegion, setSelectedRegion] = useState('All')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  useEffect(() => {
    if (status === 'idle') {
      void dispatch(fetchCountries())
    }
  }, [dispatch, status])

  const regions = useMemo(() => {
    const uniqueRegions = Array.from(
      new Set(
        items
          .map((country) => country.region)
          .filter((region) => region.trim().length > 0),
      ),
    ).sort((regionA, regionB) => regionA.localeCompare(regionB))

    return ['All', ...uniqueRegions]
  }, [items])

  const activeRegion = regions.includes(selectedRegion) ? selectedRegion : 'All'

  const filteredCountries = useMemo(() => {
    if (activeRegion === 'All') {
      return items
    }

    return items.filter((country) => country.region === activeRegion)
  }, [activeRegion, items])

  const visibleCountries = useMemo(
    () => filteredCountries.slice(0, visibleCount),
    [filteredCountries, visibleCount],
  )

  const isLoading = status === 'idle' || status === 'loading'
  const hasCountries = status === 'succeeded' && filteredCountries.length > 0
  const hasMoreCountries = visibleCount < filteredCountries.length

  const handleRegionSelect = (region: string) => {
    setSelectedRegion(region)
    setVisibleCount(PAGE_SIZE)
  }

  const handleLoadMore = () => {
    setVisibleCount((previousCount) => previousCount + PAGE_SIZE)
  }

  return (
    <main className="home-page">
      <header className="home-topbar">
        <span className="home-brand">Countries</span>
        <RegionFilters
          regions={regions}
          selectedRegion={activeRegion}
          showMobile={showMobileFilters}
          onSelect={handleRegionSelect}
          onToggleMobile={setShowMobileFilters}
        />
      </header>

      <section className="welcome-header" aria-label="Welcome heading">
        <h1>WELCOME</h1>
      </section>

      <HeroSlider slides={heroSlides} />

      <section className="countries-section" aria-label="Countries list">
        {isLoading && (
          <div className="data-state" data-testid="loading-state">
            <Spinner animation="border" role="status" />
          </div>
        )}

        {status === 'failed' && (
          <div className="data-state">
            <Alert variant="danger" className="mb-3">
              {error ?? 'Unable to load countries.'}
            </Alert>
            <Button variant="dark" onClick={() => void dispatch(fetchCountries())}>
              Retry
            </Button>
          </div>
        )}

        {status === 'succeeded' && filteredCountries.length === 0 && (
          <p className="empty-state">No countries found for the selected region.</p>
        )}

        {hasCountries && (
          <Row className="g-3">
            {visibleCountries.map((country) => (
              <Col key={`${country.name}-${country.region}`} xs={12} md={6}>
                <CountryCard country={country} />
              </Col>
            ))}
          </Row>
        )}

        {hasCountries && hasMoreCountries && (
          <div className="load-more-wrap">
            <Button className="load-more-btn" onClick={handleLoadMore}>
              Load more
            </Button>
          </div>
        )}
      </section>

      <footer className="home-footer">
        <div className="footer-social">
          {footerIcons.map((Icon, index) => (
            <button
              type="button"
              key={`footer-social-${index}`}
              className="footer-social-btn"
              aria-label="Social media"
            >
              <Icon />
            </button>
          ))}
        </div>
        <p className="footer-email">Example@email.com</p>
        <p className="footer-copy">Copyright © 2020 Name. All rights reserved.</p>
      </footer>
    </main>
  )
}

export default HomePage
