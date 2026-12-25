export default function SiteFooter() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="name">EBE</div>
            <p>
              Elegant Built Environment
            </p>
          </div>
          <div className="footer__cols">
            <div className="footer__col">
              <h4>Studio</h4>
              <ul>
                <li><a href="/about">About</a></li>
                <li><a href="/services">Services</a></li>
                <li><a href="/projects">Projects</a></li>
                <li><a href="/insights">Insights</a></li>
                <li><a href="/careers">Careers</a></li>
              </ul>
            </div>
            <div className="footer__col">
              <h4>More</h4>
              <ul>
                <li><a href="/privacy">Privacy</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} EBE — Elegant Built Environment.</span>
          <span>Design · Development · Project Advisory</span>
        </div>
      </div>
    </footer>
  );
}
