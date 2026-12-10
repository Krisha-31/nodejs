import ProductCarousel from '../assets/ProductCarousel'
import { ALL_PRODUCTS, MOST_VIEWED_IDS } from '../assets/shopData'

export default function Mostview() {
  const mostViewed = MOST_VIEWED_IDS.map((id) =>
    ALL_PRODUCTS.find((p) => p.id === id),
  ).filter(Boolean)

  return <ProductCarousel heading="Most-viewed items" products={mostViewed} />
}