import "./App.css"; // CSS file

function App() {
  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-container">
          <h1 className="logo">BusTraveller</h1>
          <ul className="nav-links">
            <li><a href="#features">Features</a></li>
            <li><a href="#booking">Booking</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

     <section className="hero-section">
   <div className="hero-box">
    <h2>Your Journey Begins Here</h2>
    <p>Book buses with comfort and convenience</p>
    <a href="#booking">Book Now</a>
  </div>
   </section>
      {/* Booking Form */}
      <section id="booking" className="booking">
        <div className="booking-form">
          <h3>Book Your Trip</h3>
          <form>
            <input type="text" placeholder="From City" />
            <input type="text" placeholder="To City" />
            <input type="date" />
            <input type="number" placeholder="Passengers" />
            <button>Search Buses</button>
          </form>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="features">
        <h3>Why Choose Us?</h3>
        <div className="feature-boxes">
          <div className="feature">
            <h4>Safe Travel</h4>
            <p>Well-maintained buses with experienced drivers.</p>
          </div>
          <div className="feature">
            <h4>Easy Booking</h4>
            <p>Book your trip in seconds with our easy form.</p>
          </div>
          <div className="feature">
            <h4>24/7 Support</h4>
            <p>Always available to help with your trip.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="footer">
        <p>📍 Kolkata, India</p>
        <p>📞 +91 99999 99999</p>
        <p>📧 support@bustraveller.com</p>
        <p>© 2025 BusTraveller. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;


