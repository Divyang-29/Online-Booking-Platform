import { useState } from "react";
import { postData } from "../utils/api";

export default function BlogForm() {
  const [form, setForm] = useState({
    title: "",
    content: "",
    comments: ""
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    try {
      await postData("http://localhost:8080/api/blogs", form);
      alert("Blog created");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <>
      <h2>Create Blog</h2>
      <form onSubmit={submit}>
        <input name="title" placeholder="Title" onChange={handleChange} />
        <textarea name="content" placeholder="Content" onChange={handleChange} />
        <button>Create</button>
      </form>
    </>
  );
}
