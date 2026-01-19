import { useState } from "react";
import { postData } from "../utils/api";

export default function StaffForm() {
  const [form, setForm] = useState({
    name: "",
    position: "",
    image_url: ""
  });

  const submit = async e => {
    e.preventDefault();
    await postData("http://localhost:8080/api/staff", form);
    alert("Staff added");
  };

  return (
    <form onSubmit={submit}>
      <h2>Add Staff</h2>
      <input placeholder="Name" onChange={e => setForm({...form,name:e.target.value})}/>
      <input placeholder="Position" onChange={e => setForm({...form,position:e.target.value})}/>
      <input placeholder="Image URL" onChange={e => setForm({...form,image_url:e.target.value})}/>
      <button>Add Staff</button>
    </form>
  );
}
