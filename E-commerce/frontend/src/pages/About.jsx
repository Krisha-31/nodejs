import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

const STORE_FEATURES = [
  {
    id: 'search',
    title: 'Icon block with text',
    description:
      'We focus on making every purchase effortless. Browse customer ratings to compare items easily, use instant search when you know what you want, or narrow down choices with category, size, and color filters to save time.',
    icon: (
      <svg width="46" height="46" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
      </svg>
    ),
  },
  {
    id: 'delivery',
    title: 'Delivery to all regions',
    description:
      'We ship orders reliably across regions so your packages arrive right at your doorstep or business address on schedule. Every shipment is carefully packed to keep your items safe and intact in transit.',
    icon: (
      <svg width="46" height="46" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
      </svg>
    ),
  },
  {
    id: 'quality',
    title: 'The highest quality of products',
    description:
      'We stand behind the quality of every product in our catalog. Backed by years of wholesale experience and thousands of satisfied shoppers, our team inspects products carefully so specifications always match expectations.',
    icon: (
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
      </svg>
    ),
  },
]

const TEAM_MEMBERS = [
  {
    id: 1,
    name: 'John Doe',
    image: '/images/team-1.jpg',
    bio: 'Senior sales specialist with 15 years of industry experience and deep knowledge of our entire product catalog.',
  },
  {
    id: 2,
    name: 'Jessica Priston',
    image: '/images/team-2.jpg',
    bio: 'Friendly customer support specialist always ready to guide you to the right product with a helpful smile.',
  },
  {
    id: 3,
    name: 'Sam Kromstain',
    image: '/images/team-3.jpg',
    bio: 'Wholesale account manager. Reach out to him whenever you are planning bulk or batch orders from our store.',
  },
  {
    id: 4,
    name: 'Edna Barton',
    image: '/images/team-4.jpg',
    bio: 'Quality assurance manager dedicated to inspecting outgoing shipments and resolving product quality questions.',
  },
]

const TESTIMONIALS = [
  {
    id: 1,
    quote:
      'Placed an order recently and everything arrived right on schedule. The product quality is great and pricing is very reasonable. I have already recommended your store to friends for the variety and service, and I will definitely be ordering again.',
    author: 'Mary Taba',
  },
  {
    id: 2,
    quote:
      'Some of the fastest customer support I have experienced. My order arrived at my doorstep the very next day, and the team was friendly and helpful throughout. Truly exceeded expectations!',
    author: 'Virginia Ubert',
  },
]

export default function About() {
  return (
    <>
      <Header />

      <div className="container">
        <div className="breadcrumbs-bar">
          <Link to="/">Home</Link>
          <span> &gt; </span>
          <span>About Us</span>
        </div>

        <main className="about-page">
          <h1 className="about-page-title">About Us</h1>

          <section className="about-section">
            <h2 className="about-subheading">
              Catering to your requirements, handling your needs with care
            </h2>
            <p className="about-intro-text">
              Shoprom is built to be more than an ordinary online store. Alongside
              dependable everyday and wholesale products, we focus on delivering
              a smooth, enjoyable shopping experience from start to finish.
              Instead of juggling errands between multiple shops while managing
              family, business, and daily routines, you can order everything you
              need in just a few clicks from any device.
            </p>
          </section>

          <section className="about-section">
            <h2 className="about-subheading">Store events</h2>
            <div className="about-events-grid">
              {STORE_FEATURES.map((item) => (
                <div key={item.id} className="about-event-card">
                  <div className="about-event-circle">{item.icon}</div>
                  <h3 className="about-event-title">{item.title}</h3>
                  <p className="about-event-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="about-section">
            <h2 className="about-subheading">Our team</h2>
            <div className="about-team-grid">
              {TEAM_MEMBERS.map((member) => (
                <article key={member.id} className="about-team-card">
                  <div className="about-team-photo">
                    <img src={member.image} alt={member.name} />
                  </div>
                  <h3 className="about-team-name">{member.name}</h3>
                  <p className="about-team-bio">{member.bio}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="about-section">
            <h2 className="about-subheading">Testimonials</h2>
            <div className="about-testimonials-list">
              {TESTIMONIALS.map((item) => (
                <blockquote key={item.id} className="about-testimonial-item">
                  <p>{item.quote}</p>
                  <footer className="about-testimonial-author">
                    — {item.author}
                  </footer>
                </blockquote>
              ))}
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </>
  )
}