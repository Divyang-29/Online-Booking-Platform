import { useState } from "react";
import { postData } from "../utils/api";

export default function TestimonialForm() {
  const [form, setForm] = useState({
    name: "",
    designation: "",
    country: "",
    message: "",
    rating: 5
  });

  const submit = async e => {
    e.preventDefault();
    await postData("http://localhost:8080/api/testimonials", form);
    alert("Testimonial added");
  };

  return (
    <form onSubmit={submit}>
      <h2>Add Testimonial</h2>
      <input placeholder="Name" onChange={e => setForm({...form,name:e.target.value})}/>
      <input placeholder="Designation" onChange={e => setForm({...form,designation:e.target.value})}/>
      <input placeholder="Country" onChange={e => setForm({...form,country:e.target.value})}/>
      <textarea placeholder="Message" onChange={e => setForm({...form,message:e.target.value})}/>
      <button>Add</button>
    </form>
  );
}
