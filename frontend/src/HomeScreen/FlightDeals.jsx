import { useNavigate } from "react-router-dom";
import "./FlightDeals.css";


export default function FlightDeals() {
    const navigate = useNavigate();
  const deals = [
    {
      title: "London To America",
      desc: "There are many variations passagesu if slightly believa are going use.",
      time: "Start Arrival: 20:30 - Reach: 14:20",
      price: "€65",
      img: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      title: "Kingdom To Paris",
      desc: "There are many variations passagesu if slightly believa are going use.",
      time: "Start Arrival: 20:30 - Reach: 14:20",
      price: "€65",
      img: "https://images.unsplash.com/photo-1588979355313-6711a095465f?q=80&w=972&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      title: "Switzerland To Denmark",
      desc: "There are many variations passagesu if slightly believa are going use.",
      time: "Start Arrival: 20:30 - Reach: 14:20",
      price: "€65",
      img: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      title: "Greece To Italy",
      desc: "There are many variations passagesu if slightly believa are going use.",
      time: "Start Arrival: 20:30 - Reach: 14:20",
      price: "€65",
      img: "https://images.unsplash.com/photo-1499914485622-a88fac536970?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  return (
    <section className="flight-deals">
      <div className="container">
        <span className="section-tag">Flight Deals</span>
        <h2>Make & Enjoy Your Best Flight Booking</h2>
        <p className="section-desc">
          Lorem ipsum dolor sit amet, consectetur variations that
          adipiscing elit seds do eiusmod tempor incididunt.
        </p>

        <div className="deals-grid">
          {deals.map((item, index) => (
            <div className="deal-card" key={index}>
              <img src={item.img} alt={item.title} />

              <div className="deal-content">
                <div className="rating">★★★★★</div>

                <h4>{item.title}</h4>
                <p>{item.desc}</p>

                <span className="time">{item.time}</span>

                <div className="deal-footer">
                  <span className="price">
                    {item.price} <small>Per Guest</small>
                  </span>
                  <button className="book-btn" onClick={()=>navigate("/booking")}>Book Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
