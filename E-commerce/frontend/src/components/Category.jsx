import { Link } from 'react-router-dom'
import { CATEGORY_BLOCKS } from '../assets/shopData'

export default function Category() {
  return (
    <section className="category-section">
      <div className="container">
        <div className="category-grid">
          {CATEGORY_BLOCKS.map((block) => (
            <div key={block.id} className="category-card">
              <Link to="/collection" className="category-thumb">
                <img src={block.image} alt="Shoprom Category" loading="lazy" />
              </Link>

              <div>
                <ul className="category-links">
                  {block.links.map((item, idx) => (
                    <li key={`${block.id}-${item.slug}-${idx}`}>
                      <Link to={`/collection?category=${item.slug}`}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link to="/collection" className="category-see-all">
                  See All
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="section-cta-center">
          <Link to="/collection" className="btn-accent">
            See All Categories
          </Link>
        </div>
      </div>
    </section>
  )
}