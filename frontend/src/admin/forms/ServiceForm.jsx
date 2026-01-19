import { useState } from "react";
import { postData } from "../utils/api";

export default function ServiceForm() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    image_url: "",
    rate_per_hour: ""
  });

  const submit = async e => {
    e.preventDefault();
    await postData("http://localhost:8080/api/services", form);
    alert("Service added");
  };

  return (
    <form onSubmit={submit}>
      <h2>Add Service</h2>
      <input placeholder="Title" onChange={e => setForm({...form,title:e.target.value})}/>
      <textarea placeholder="Description" onChange={e => setForm({...form,description:e.target.value})}/>
      <input placeholder="Image URL" onChange={e => setForm({...form,image_url:e.target.value})}/>
      <input placeholder="Rate / Hour" onChange={e => setForm({...form,rate_per_hour:e.target.value})}/>
      <button>Add Service</button>
    </form>
  );
}
