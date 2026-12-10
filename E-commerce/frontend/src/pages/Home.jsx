import Header from '../components/Header'
import Herosection from '../components/Herosection'
import Category from '../components/Category'
import Dealstoday from '../components/Dealstoday'
import Gift from '../components/Gift'
import Seller from '../components/Seller'
import Mostview from '../components/Mostview'
import Brand from '../components/Brand'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Herosection />
        <Category />
        <Dealstoday />
        <Gift />
        <Seller />
        <Mostview />
        <Brand />
      </main>
      <Footer />
    </>
  )
}