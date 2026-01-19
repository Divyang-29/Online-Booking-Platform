import { useState } from "react";
import { postData } from "../utils/api";

export default function FlightForm() {
  const [form, setForm] = useState({
    origin: "",
    destination: "",
    price: "",
    airline: ""
  });

  const submit = async e => {
    e.preventDefault();
    await postData("http://localhost:8080/api/flights", form);
    alert("Flight added");
  };

  return (
    <form onSubmit={submit}>
      <h2>Add Flight</h2>
      <input placeholder="Origin" onChange={e => setForm({...form,origin:e.target.value})}/>
      <input placeholder="Destination" onChange={e => setForm({...form,destination:e.target.value})}/>
      <input placeholder="Airline" onChange={e => setForm({...form,airline:e.target.value})}/>
      <input placeholder="Price" onChange={e => setForm({...form,price:e.target.value})}/>
      <button>Add Flight</button>
    </form>
  );
}
