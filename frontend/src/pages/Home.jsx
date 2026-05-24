export default function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Fresh Groceries Delivered to Your Door</h1>
          <p className="hero-subtitle">Order fresh vegetables, fruits, and more from the comfort of your home</p>
          <div className="hero-buttons">
            <a href="/products" className="btn btn-primary">Shop Now</a>
            <a href="#" className="btn btn-secondary">Learn More</a>
          </div>
        </div>
      </section>

      <section className="categories">
        <div className="section-container">
          <h2 className="section-title">Popular Categories</h2>
          <div className="categories-grid">
            {['Vegetables', 'Fruits', 'Dairy', 'Bakery'].map((cat) => (
              <a key={cat} href={`/products?category=${cat.toLowerCase()}`} className="category-card">
                <div className="category-icon">🥬</div>
                <h3>{cat}</h3>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="features">
        <div className="section-container">
          <h2 className="section-title">Why Choose JLK Grocery?</h2>
          <div className="features-grid">
            {[
              { icon: '🚚', title: 'Fast Delivery', desc: 'Delivered within 24 hours' },
              { icon: '✅', title: 'Fresh Products', desc: 'Sourced daily from local farms' },
              { icon: '💰', title: 'Best Prices', desc: 'Competitive pricing and offers' },
              { icon: '🛡️', title: 'Quality Assured', desc: 'Premium quality guaranteed' },
            ].map((feature) => (
              <div key={feature.title} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .home-page {
          width: 100%;
        }

        .hero {
          background: linear-gradient(135deg, #f0fdf4 0%, #1FAE4B 100%);
          color: white;
          padding: 6rem 1.5rem;
          text-align: center;
          margin: -2rem -1.5rem 0 -1.5rem;
        }

        .section-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 1.5rem;
        }

        .hero-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .hero-title {
          margin: 0 0 1rem;
          font-size: 3rem;
          font-weight: 700;
          line-height: 1.2;
        }

        .hero-subtitle {
          margin: 0 0 2rem;
          font-size: 1.25rem;
          opacity: 0.95;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn {
          padding: 0.75rem 2rem;
          border-radius: 0.5rem;
          text-decoration: none;
          font-weight: 600;
          display: inline-block;
          transition: all 0.3s ease;
        }

        .btn-primary {
          background: white;
          color: #1FAE4B;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }

        .btn-secondary {
          background: transparent;
          color: white;
          border: 2px solid white;
        }

        .btn-secondary:hover {
          background: white;
          color: #1FAE4B;
        }

        .section-title {
          margin: 0 0 3rem;
          text-align: center;
          font-size: 2rem;
          font-weight: 700;
          color: #1f2937;
        }

        .categories {
          padding: 4rem 1.5rem;
          background: #f9fafb;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 2rem;
        }

        .category-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem 1.5rem;
          background: white;
          border-radius: 1rem;
          text-decoration: none;
          border: 2px solid transparent;
          transition: all 0.3s ease;
          color: inherit;
        }

        .category-card:hover {
          border-color: #1FAE4B;
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(31, 174, 75, 0.15);
        }

        .category-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .category-card h3 {
          margin: 0;
          font-size: 1.125rem;
          color: #1f2937;
        }

        .features {
          padding: 4rem 1.5rem;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .feature-card {
          padding: 2rem;
          background: white;
          border-radius: 1rem;
          border: 1px solid #e5e7eb;
          text-align: center;
          transition: all 0.3s ease;
        }

        .feature-card:hover {
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
          transform: translateY(-2px);
        }

        .feature-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .feature-card h3 {
          margin: 0 0 0.5rem;
          font-size: 1.25rem;
          font-weight: 600;
          color: #1f2937;
        }

        .feature-card p {
          margin: 0;
          color: #6b7280;
        }

        @media (max-width: 768px) {
          .hero {
            padding: 3rem 1rem;
          }

          .hero-title {
            font-size: 2rem;
          }

          .hero-subtitle {
            font-size: 1rem;
          }

          .hero-buttons {
            flex-direction: column;
          }

          .btn {
            width: 100%;
          }

          .section-title {
            font-size: 1.5rem;
          }

          .categories-grid,
          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}
