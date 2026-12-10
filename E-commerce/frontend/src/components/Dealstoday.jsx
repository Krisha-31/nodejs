import ProductCarousel from '../assets/ProductCarousel'
import { ALL_PRODUCTS, DEALS_TODAY_IDS } from '../assets/shopData'

export default function Dealstoday() {
  const deals = DEALS_TODAY_IDS.map((id) =>
    ALL_PRODUCTS.find((p) => p.id === id),
  ).filter(Boolean)

  return <ProductCarousel heading="Today's Deals" products={deals} />
}