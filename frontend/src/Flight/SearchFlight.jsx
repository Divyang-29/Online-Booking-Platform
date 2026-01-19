import "./SearchFlight.css"

export default function SearchFlight() {
  return (
    <>
      <div className="flight-search-section mt-5 ">
        <div className="search-box">
          <div className="tabs">
            <button className="active">Hotels</button>
            <button>Airlines</button>
            <button>Buses</button>
          </div>

          <div className="search-fields">
            <input placeholder="From" />
            <input placeholder="To" />
            <select>
              <option>Stops</option>
              <option>Non-stop</option>
              <option>1 Stop</option>
            </select>
            <input placeholder="Min Price" />
            <input placeholder="Max Price" />
            <button className="search-btn">Search Flights</button>
          </div>
        </div>
      </div>
    </>
  );
}
