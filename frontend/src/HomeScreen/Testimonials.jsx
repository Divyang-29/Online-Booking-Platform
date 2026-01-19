import "./Testimonials.css";

export default function Testimonials() {
  const reviews = [
    {
      name: "Cheyenne Cormier",
      country: "From Ukraine",
      image:
        "https://randomuser.me/api/portraits/men/32.jpg",
      text: `Which don't look even slightly believable. If you are going to use
      passage there are many variations of passages Lorem Ipsum available
      but majority is have suffered alteration in some form injected humour,
      randomised words chunks as necessary, making this the first true Internet.`,
    },
    {
      name: "Cleora Wiegand",
      country: "From Spain",
      image:
        "https://randomuser.me/api/portraits/men/44.jpg",
      text: `Which don't look even slightly believable. If you are going to use
      passage there are many variations of passages Lorem Ipsum available
      but majority is have suffered alteration in some form injected humour,
      randomised words chunks as necessary, making this the first true Internet.`,
    },
  ];

  return (
    <section className="testimonials">
      <div className="container">
        <span className="section-tag">What Say, Clients</span>
        <h2>Our Clients Are Important To Us</h2>
        <p className="section-desc">
          Lorem ipsum dolor sit amet, consectetur variations that adipiscing
          elit seds do eiusmod tempor quis ipsum suspendisse.
        </p>

        <div className="testimonial-grid">
          {reviews.map((item, index) => (
            <div className="testimonial-card" key={index}>
              <p className="review-text">{item.text}</p>

              <div className="review-footer">
                <div className="review-user">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <h5>{item.name}</h5>
                    <span>{item.country}</span>
                  </div>
                </div>

                <div className="quote">❝ ❞</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
