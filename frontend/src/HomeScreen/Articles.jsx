import "./Articles.css";

export default function Articles() {
  const articles = [
    {
      title: "Things You Must See While In Dubai",
      desc: "Have suffered alteration some form injected as making this the first true Internet.",
      image:
        "https://torado.envytheme.com/online-booking-2/default/assets/images/blogs/blog-1.webp",
      date: "21 July",
    },
    {
      title: "Be Careful Of When Are Snowings",
      desc: "Have suffered alteration some form injected as making this the first true Internet.",
      image:
        "https://torado.envytheme.com/online-booking-2/default/assets/images/blogs/blog-2.webp",
      date: "21 July",
    },
    {
      title: "Had A Nice Day At The Hotels",
      desc: "Have suffered alteration some form injected as making this the first true Internet.",
      image:
        "https://torado.envytheme.com/online-booking-2/default/assets/images/blogs/blog-3.webp",
      date: "21 July",
    },
  ];

  return (
    <section className="articles">
      <div className="container">
        {/* Header */}
        <div className="articles-header">
          <div>
            <span className="section-tag">Our Articles</span>
            <h2>
              We’re Connected To Help You All <br />
              The Time
            </h2>
          </div>

          <p className="header-desc">
            Have suffered alteration in some form injected humour, randomised
            words chunks as necessary, making this the first true Internet.
          </p>
        </div>

        {/* Grid */}
        <div className="articles-grid">
          {articles.map((item, index) => (
            <div className="article-card" key={index}>
              <div className="article-image">
                <img src={item.image} alt={item.title} />
                <span className="date-badge">
                  {item.date.split(" ")[0]} <br />
                  <small>{item.date.split(" ")[1]}</small>
                </span>
              </div>

              <div className="article-content">
                <div className="article-meta">
                  <span>👤 Admin</span>
                  <span>💬 0 Comments</span>
                </div>

                <h4>{item.title}</h4>
                <p>{item.desc}</p>

                <button className="read-more">
                  → Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
