import { Link } from 'react-router-dom'
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Company Info */}
          <div className="footer-section">
            <h3 className="footer-title">JLK Grocery</h3>
            <p className="footer-desc">
              Your trusted online grocery store delivering fresh products to your doorstep.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <nav className="footer-links">
              <Link to="/products">Products</Link>
              <Link to="/products?category=vegetables">Vegetables</Link>
              <Link to="/products?category=fruits">Fruits</Link>
              <Link to="/products?category=dairy">Dairy</Link>
            </nav>
          </div>

          {/* Customer Service */}
          <div className="footer-section">
            <h4 className="footer-heading">Customer Service</h4>
            <nav className="footer-links">
              <Link to="/contact">Contact Us</Link>
              <Link to="/faq">FAQ</Link>
              <Link to="/returns">Returns</Link>
              <Link to="/shipping">Shipping Info</Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="footer-section">
            <h4 className="footer-heading">Contact Us</h4>
            <div className="contact-info">
              <div className="contact-item">
                <Phone size={18} />
                <a href="tel:+911234567890">+91 123 456 7890</a>
              </div>
              <div className="contact-item">
                <Mail size={18} />
                <a href="mailto:support@jlkgrocery.com">support@jlkgrocery.com</a>
              </div>
              <div className="contact-item">
                <MapPin size={18} />
                <p>123 Main Street, Delhi, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="newsletter-section">
          <h4>Subscribe to Newsletter</h4>
          <p>Get latest offers and updates delivered to your inbox</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Enter your email" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>&copy; {currentYear} JLK Grocery. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/cookies">Cookie Policy</Link>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          background: #1f2937;
          color: #e5e7eb;
          margin-top: 4rem;
          padding-top: 3rem;
        }

        .footer-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 1.5rem 2rem;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .footer-section {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .footer-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1FAE4B;
          margin-bottom: 0.5rem;
        }

        .footer-heading {
          font-size: 1rem;
          font-weight: 600;
          color: white;
          margin-bottom: 0.5rem;
        }

        .footer-desc {
          line-height: 1.6;
          color: #d1d5db;
        }

        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 0.5rem;
        }

        .social-link {
          color: #e5e7eb;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(31, 174, 75, 0.1);
          transition: all 0.3s ease;
        }

        .social-link:hover {
          background: #1FAE4B;
          color: white;
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-links a {
          color: #d1d5db;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-links a:hover {
          color: #1FAE4B;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          color: #d1d5db;
        }

        .contact-item a,
        .contact-item p {
          margin: 0;
          color: #d1d5db;
        }

        .contact-item a:hover {
          color: #1FAE4B;
        }

        .newsletter-section {
          background: rgba(31, 174, 75, 0.1);
          border: 1px solid rgba(31, 174, 75, 0.3);
          border-radius: 0.5rem;
          padding: 2rem;
          text-align: center;
          margin-bottom: 2rem;
        }

        .newsletter-section h4 {
          color: white;
          margin-bottom: 0.5rem;
        }

        .newsletter-form {
          display: flex;
          gap: 0.5rem;
          margin-top: 1rem;
          max-width: 400px;
          margin-left: auto;
          margin-right: auto;
        }

        .newsletter-form input {
          flex: 1;
          padding: 0.75rem;
          border: none;
          border-radius: 0.5rem;
        }

        .newsletter-form button {
          padding: 0.75rem 1.5rem;
          background: #1FAE4B;
          color: white;
          border: none;
          border-radius: 0.5rem;
          cursor: pointer;
          font-weight: 600;
        }

        .newsletter-form button:hover {
          background: #15803d;
        }

        .footer-bottom {
          padding-top: 2rem;
          border-top: 1px solid #374151;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .footer-legal {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .footer-legal a {
          color: #d1d5db;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-legal a:hover {
          color: #1FAE4B;
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }

          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
          }

          .newsletter-form {
            flex-direction: column;
          }
        }
      `}</style>
    </footer>
  )
}
