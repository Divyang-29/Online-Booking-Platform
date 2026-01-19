import { useState } from "react";
import { postData } from "../utils/api";

export default function FaqForm() {
  const [form, setForm] = useState({
    category: "",
    question: "",
    answer: ""
  });

  const submit = async e => {
    e.preventDefault();
    await postData("http://localhost:8080/api/faqs", form);
    alert("FAQ added");
  };

  return (
    <form onSubmit={submit}>
      <h2>Add FAQ</h2>
      <input placeholder="Category" onChange={e => setForm({...form,category:e.target.value})}/>
      <input placeholder="Question" onChange={e => setForm({...form,question:e.target.value})}/>
      <textarea placeholder="Answer" onChange={e => setForm({...form,answer:e.target.value})}/>
      <button>Add FAQ</button>
    </form>
  );
}
