import { Link } from 'react-router-dom'
import BrandCard from '../components/BrandCard'
import { brands } from '../data/brands'
import '../App.css'

function Home() {
  return (
    <div className="container">
      <header>
        <h1>Reimagining existing brands</h1>
      </header>

      <div className="cards-grid">
        {brands.map(brand => (
          <Link key={brand.id} to={`/brand/${brand.id}`} style={{ textDecoration: 'none' }}>
            <BrandCard brand={brand} />
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Home

