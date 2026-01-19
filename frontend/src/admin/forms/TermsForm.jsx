import { useState } from "react";
import { postData } from "../utils/api";

export default function TermsForm() {
  const [form, setForm] = useState({
    section_number: "",
    title: "",
    content: "",
    points: ""
  });

  const submit = async e => {
    e.preventDefault();
    await postData("http://localhost:8080/api/terms", {
      ...form,
      points: form.points ? form.points.split("\n") : null
    });
    alert("Terms section added");
  };

  return (
    <form onSubmit={submit}>
      <h2>Add Terms</h2>
      <input placeholder="Section Number" onChange={e => setForm({...form,section_number:e.target.value})}/>
      <input placeholder="Title" onChange={e => setForm({...form,title:e.target.value})}/>
      <textarea placeholder="Content" onChange={e => setForm({...form,content:e.target.value})}/>
      <textarea placeholder="Points (one per line)" onChange={e => setForm({...form,points:e.target.value})}/>
      <button>Add</button>
    </form>
  );
}
