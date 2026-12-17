
import './App.css'

function App() {

const handleBooking = (e) => {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);

  const name = formData.get("name");
  const phone = formData.get("phone");
  const treatment = formData.get("treatment");
  const date = formData.get("date");
  const message = formData.get("message");

  const whatsappMessage = `New Appointment Request

Name: ${name}
Phone: ${phone}
Treatment: ${treatment}
Date: ${date}
Message: ${message}`;

  const whatsappURL = `https://wa.me/923339449674?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank");
};

  return (
    <div className="website">

      <nav className="navbar">
        <h2>SELF-CARE <span>AESTHETIC</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-btn">
          Book Appointment
        </a>
      </nav>

     
<section className="hero" id="home">

<div
  className="hero-content"
  style={{
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  }}
>
    <p className="small-title">
      AESTHETIC & SKIN CARE CLINIC
    </p>

   <h1 style={{ textAlign: "right side", width: "100%" }}>
  <span> Let Your Skin Breath</span>
</h1>

    <p>
      Discover professional aesthetic treatments,
      advanced skincare and beauty services
      in a comfortable environment.
    </p>

    <a href="#services" className="main-btn">
      Explore Treatments
    </a>
  </div>

  <div className="hero-image">
    <img
      src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900"
      alt="Professional Facial Treatment"
    />
  </div>

</section>


      <section className="about" id="about">
        <p className="small-title">ABOUT OUR CLINIC</p>

    <h2 style={{ textAlign: "center" }}>
  Welcome To <span>Self-Care Aesthetic</span>
</h2>


        <p>
          We are dedicated to helping you feel confident
          through personalized aesthetic, skincare
          and beauty services.
          Your beauty and self-care are our priority.
        </p>
      </section>

    
<section className="services" id="services">
  <p className="small-title">OUR SERVICES</p>

  <h2>
    Explore Our <span>Treatments</span>
  </h2>

  <div className="service-container">

    <div className="service-card">
      <img src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600" alt="Skin Treatments" />
      <h3>Skin Treatments</h3>
      <p>Personalized skincare and skin care solutions.</p>
    </div>

    <div className="service-card">
      <img src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600" alt="Laser Treatments" />
      <h3>Laser Treatments</h3>
      <p>Professional aesthetic laser services.</p>
    </div>

    <div className="service-card">
      <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600" alt="Facial Treatments" />
      <h3>Facial Treatments</h3>
      <p>Refresh and care for your skin.</p>
    </div>

    <div className="service-card">
      <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600" alt="Hair Treatments" />
      <h3>Hair Treatments</h3>
      <p>Professional hair care and treatments.</p>
    </div>

    <div className="service-card">
      <img src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600" alt="Beauty Services" />
      <h3>Beauty Services</h3>
      <p>Beauty and personal care treatments.</p>
    </div>

    <div className="service-card">
      <img src="https://images.unsplash.com/photo-1552693673-1bf958298935?w=600" alt="Skin Consultation" />
      <h3>Skin Consultation</h3>
      <p>Personalized skincare consultation.</p>
    </div>

  </div>
</section>


      <section className="contact" id="contact">


<section className="gallery" id="gallery">
  <p className="small-title">OUR GALLERY</p>
  <h2>Explore Our <span>Gallery</span></h2>

  <div className="gallery-container">
    <div className="gallery-card">
      <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600" alt="Facial Treatment" />
      <h3>Facial Treatments</h3>
    </div>

    <div className="gallery-card">
      <img src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600" alt="Skincare" />
      <h3>Skin Care</h3>
    </div>

    <div className="gallery-card">
      <img src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=600" alt="Beauty Care" />
      <h3>Beauty Care</h3>
    </div>
  </div>
</section>

        <p className="small-title">BOOK YOUR VISIT</p>

      <h2 style={{ textAlign: "center" }}>
  Your Beauty Journey <span>Starts Here</span>
</h2>

        <p>Contact us to book your appointment.</p>



<form className="appointment-form" onSubmit={handleBooking}>
  <input
    type="text"
    name="name"
    placeholder="Your Full Name"
    required
  />

  <input
    type="tel"
    name="phone"
    placeholder="Your Phone Number"
    required
  />

  <select name="treatment" required defaultValue="">
    <option value="" disabled>Select Treatment</option>
    <option>Skin Treatments</option>
    <option>Laser Treatments</option>
    <option>Facial Treatments</option>
    <option>Hair Treatments</option>
    <option>Beauty Services</option>
    <option>Skin Consultation</option>
  </select>

  <input type="date" name="date" required />

  <textarea
    name="message"
    placeholder="Your Message"
    rows="4"
  ></textarea>

  <button type="submit" className="main-btn">
    Submit Appointment
  </button>
</form>


        <a href="https://wa.me/923000000000" className="main-btn">
          Book Appointment
        </a>
      </section>

     
<footer className="footer">

  <div className="footer-container">

    <div className="footer-about">
      <h2>SELF-CARE <span>AESTHETIC</span></h2>
      <p>
        Your beauty and self-care are our priority.
        Discover professional skincare and aesthetic
        treatments with us.
      </p>
    </div>

    <div className="footer-links">
      <h3>Quick Links</h3>
      <a href="#home">Home</a>
      <a href="#about">About Us</a>
      <a href="#services">Our Services</a>
      <a href="#gallery">Gallery</a>
      <a href="#contact">Contact</a>
    </div>

    <div className="footer-contact">
      <h3>Contact Us</h3>
      <p>WhatsApp: 0333-9449674</p>
      <a href="https://wa.me/923339449674" target="_blank" rel="noreferrer">
        Chat With Us
      </a>
    </div>

  </div>

  <div className="footer-bottom">
    <p>© 2026 Self-Care Aesthetic. All Rights Reserved.</p>
  </div>

</footer>

</div>
)
}
export default App;
