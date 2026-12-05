import type { Page } from "@/types"

export default function Footer({
  navigate,
}: {
  navigate: (page: Page) => void
}) {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-intro">
          <div className="brand brand--footer">
            <img
              className="brand-logo"
              src="/images/signature/logo2.png"
              alt=""
              style={{ width: 45, height: 45 }}
            />
            <span>
              <strong>Signature Suites</strong>
              <small>The Gambia</small>
            </span>
          </div>
          <p>
            Thoughtful apartments and warm Gambian hospitality, made for stays
            that feel beautifully uncomplicated.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <button onClick={() => navigate("apartments")}>Apartments</button>
          <button onClick={() => navigate("stay-options")}>Stay options</button>
          <button onClick={() => navigate("amenities")}>Amenities</button>
          <button onClick={() => navigate("about")}>Our story</button>
        </div>
        <div>
          <h4>Visit</h4>
          <p>
            Bijilo
            <br />
            The Gambia
          </p>
          <button onClick={() => navigate("contact")}>Get directions</button>
        </div>
        <div>
          <h4>Enquiries</h4>
          <a href="tel:+220833344167">+220 83 3344167</a>
          <a href="mailto:stay@signaturesuites.gm">stay@signaturesuites.gm</a>
          <p className="placeholder-note">Contact details are placeholders.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Signature Suites Apartment</span>
        <span>Privacy · Terms</span>
        <span>Instagram · Facebook</span>
      </div>
    </footer>
  )
}
