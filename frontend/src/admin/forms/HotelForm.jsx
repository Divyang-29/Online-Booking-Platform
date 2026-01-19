import { useState } from "react";
import { postData } from "../utils/api";

export default function HotelForm() {
  const [form, setForm] = useState({
    name: "",
    location: "",
    price_per_night: ""
  });

  const submit = async e => {
    e.preventDefault();
    await postData("http://localhost:8080/api/hotels", form);
    alert("Hotel added");
  };

  return (
    <form onSubmit={submit}>
      <h2>Add Hotel</h2>
      <input placeholder="Hotel Name" onChange={e => setForm({...form,name:e.target.value})}/>
      <input placeholder="Location" onChange={e => setForm({...form,location:e.target.value})}/>
      <input placeholder="Price per Night" onChange={e => setForm({...form,price_per_night:e.target.value})}/>
      <button>Add Hotel</button>
    </form>
  );
}
