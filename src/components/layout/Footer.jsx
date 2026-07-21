export default function Footer() {
  return (
    <footer className="site-footer">
      {/* Earth-from-space overlay effect */}
      <div className="footer-earth-glow" aria-hidden="true" />

      <div className="container footer-grid">

        {/* Column 1 — Brand + subscribe */}
        <div className="footer-brand">
          <a className="logo-box footer-logo-box" href="#">
            <span className="logo-main">GALAXY</span>
            <span className="logo-line2">GUITAR</span>
            <span className="logo-line3">PRODUCTS USA®</span>
          </a>
          <p className="footer-desc">
            For 30 Years Galaxy has provided Musicians Worldwide Unique Guitars &amp; Specialized
            Services to keep them making Music. Join Us On Your Musical Journey Welcome Aboard!
          </p>
          <address className="footer-address">
            Galaxy Guitar Products USA<br />
            United States Of America<br />
            International Tel: 702-476-9031<br />
            Open 10 AM Till 9 PM Pacific Time
          </address>
          <form className="subscribe" onSubmit={(e) => e.preventDefault()}>
            <button type="submit" className="btn subscribe-btn">SUBSCRIBE</button>
          </form>
        </div>

        {/* Column 2 — Quick links + shipping */}
        <div className="footer-mid">
          <div className="footer-quick-links">
            <span className="footer-ql-label">Quick Links–</span>
            {['Galaxy Custom Guitars', 'Finger Protectors', 'More Guitars', 'About Us', 'Contact Us', 'Policies', 'Testimonials'].map((l, i, arr) => (
              <span key={l}>
                <a href="#" className="footer-ql-link">{l}</a>
                {i < arr.length - 1 && <span className="footer-ql-sep"> / </span>}
              </span>
            ))}
          </div>

          {/* Shipping + payment */}
          <div className="footer-shipping-block">
            <p className="footer-ship-title">We Ship Worldwide ✈</p>
            <p className="footer-accept-title">We Accept</p>
            <div className="payment-logos">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/1200px-Amazon_logo.svg.png"
                alt="Discover"
                className="payment-logo"
                style={{filter:'brightness(0) invert(1)', height:'22px'}}
                onError={(e) => { e.target.style.display='none' }}
              />
              {/* Styled text badges as fallback / supplement */}
              {['DISCOVER', 'VISA', 'MASTERCARD', 'AMEX'].map((b) => (
                <span key={b} className="payment-badge">{b}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Column 3 — Social + Security + Supporting */}
        <div className="footer-right">
          <h4 className="footer-col-title">Follow Us On Social Media</h4>
          <div className="social-icons">
            <a href="#" aria-label="Facebook" className="social-icon social-fb">f</a>
            <a href="#" aria-label="YouTube" className="social-icon social-yt">▶</a>
            <a href="#" aria-label="Pinterest" className="social-icon social-pt">P</a>
            <a href="#" aria-label="Instagram" className="social-icon social-ig">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
          </div>

          <h4 className="footer-col-title mt">Website Security &amp; Trust</h4>
          <div className="trust-badges">
            <div className="trust-badge rapid">
              <span className="trust-icon">🔒</span>
              <div>
                <strong>Rapid SECURE</strong>
                <small>SSL Encryption</small>
                <small>GALAXYGUITAR.COM</small>
              </div>
            </div>
            <div className="trust-badge norton">
              <span>✓</span>
              <div>
                <strong>Norton</strong>
                <small>Safe Web Shopping</small>
              </div>
            </div>
            <div className="trust-badge google">
              <span style={{color:'#4285F4',fontWeight:900}}>G</span>
              <div>
                <strong style={{color:'#4285F4'}}>oogle</strong>
                <small>Safe Browsing</small>
              </div>
            </div>
          </div>

          <h4 className="footer-col-title mt">Supporting</h4>
          <div className="supporters">
            <div className="supporter-item">
              <span className="supporter-cross">✚</span>
              <div>
                <strong>American Red Cross</strong>
                <small>Supporter</small>
              </div>
            </div>
            <div className="supporter-item">
              <span className="supporter-star">★</span>
              <div>
                <strong>Wounded Warrior</strong>
                <small>Supporter</small>
              </div>
            </div>
            <div className="supporter-item">
              <span className="supporter-star">◆</span>
              <div>
                <strong>Disabled Veterans</strong>
                <small>Supporter</small>
              </div>
            </div>
          </div>
        </div>

      </div>

      <p className="copyright">
        GALAXY GUITAR PRODUCTS USA™ · Copyright © 1996–2026 All rights reserved
      </p>
    </footer>
  )
}
