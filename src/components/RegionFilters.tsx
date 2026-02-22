import Button from 'react-bootstrap/Button'
import Offcanvas from 'react-bootstrap/Offcanvas'
import { FaBars } from 'react-icons/fa'

interface RegionFiltersProps {
  regions: string[]
  selectedRegion: string
  showMobile: boolean
  onSelect: (region: string) => void
  onToggleMobile: (show: boolean) => void
}

const toRegionTestId = (region: string): string =>
  `region-tab-${region.replace(/\s+/g, '-')}`

function RegionFilters({
  regions,
  selectedRegion,
  showMobile,
  onSelect,
  onToggleMobile,
}: RegionFiltersProps) {
  return (
    <>
      <div
        className="region-filters-desktop d-none d-md-flex"
        role="tablist"
        aria-label="Filter countries by region"
      >
        {regions.map((region) => (
          <Button
            key={region}
            variant="link"
            className={`region-tab ${selectedRegion === region ? 'active' : ''}`}
            onClick={() => onSelect(region)}
            data-testid={toRegionTestId(region)}
          >
            {region}
          </Button>
        ))}
      </div>

      <div className="d-md-none">
        <Button
          variant="link"
          className="mobile-filter-toggle"
          onClick={() => onToggleMobile(true)}
          aria-label="Open continent filters"
        >
          <FaBars />
        </Button>
      </div>

      <Offcanvas
        show={showMobile}
        onHide={() => onToggleMobile(false)}
        placement="end"
        className="region-offcanvas"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Filter by Continent</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="d-grid gap-2">
          {regions.map((region) => (
            <Button
              key={`mobile-${region}`}
              variant={selectedRegion === region ? 'dark' : 'outline-dark'}
              className="region-offcanvas-btn"
              onClick={() => {
                onSelect(region)
                onToggleMobile(false)
              }}
            >
              {region}
            </Button>
          ))}
        </Offcanvas.Body>
      </Offcanvas>
    </>
  )
}

export default RegionFilters
