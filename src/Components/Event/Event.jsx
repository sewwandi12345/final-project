import React from 'react';
import Slider from 'react-slick';
import './Event.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import event1 from '../../assets/event1.jpg';
import event2 from '../../assets/event2.jpg';
import event3 from '../../assets/event3.jpg';

export default function Event() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: false,
  };

  return (
    <div className="event-page">
      {/* Hero */}
      <section className="event-hero">
        <h1>Discover Our Signature Events</h1>
        <p>Celebrating experiences, community, and unforgettable memories.</p>
      </section>

      {/* About Section */}
      <section className="event-about">
        <div className="about-text">
          <h2>What Makes Our Events Special?</h2>
          <p>
            Each event is crafted with care — blending culture, adventure, and innovation. From tech talks to art festivals, we bring people together to grow and celebrate.
          </p>
          <button className="cta-button">Join the Movement</button>
        </div>
        <div className="about-img">
          <img src={event2} alt="About Event" />
        </div>
      </section>

      {/* Highlights Grid */}
      <section className="event-highlights-grid">
        <h2>Event Highlights</h2>
        <div className="highlight-grid">
          <div className="highlight-card">🌿 Nature Retreats</div>
          <div className="highlight-card">🎤 Expert Panels</div>
          <div className="highlight-card">🎨 Creative Exhibits</div>
          <div className="highlight-card">🚀 Tech Demos</div>
        </div>
      </section>

      {/* Carousel Section */}
      <section className="event-gallery">
        <h2>Glimpses from Our Events</h2>
        <Slider {...settings}>
          <div><img src={event1} alt="Gallery 1" /></div>
          <div><img src={event2} alt="Gallery 2" /></div>
          <div><img src={event3} alt="Gallery 3" /></div>
        </Slider>
      </section>
    </div>
  );
}
