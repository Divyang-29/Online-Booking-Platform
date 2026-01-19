import { useState } from "react";
import { postData } from "../utils/api";

export default function DestinationForm() {
  const [form, setForm] = useState({
    title: "",
    city: "",
    country: "",
    image: "",
    price_per_guest: "",
    number_of_locations: "",
  });

  const submit = async (e) => {
    e.preventDefault();

    await postData(
      "http://localhost:8080/api/destinations",
      form
    );

    alert("Destination added successfully");

    setForm({
      title: "",
      city: "",
      country: "",
      image: "",
      price_per_guest: "",
      number_of_locations: "",
    });
  };

  return (
    <form onSubmit={submit}>
      <h2>Add Destination</h2>

      <input
        placeholder="Title"
        value={form.title}
        onChange={(e) =>
          setForm({ ...form, title: e.target.value })
        }
      />

      <input
        placeholder="City"
        value={form.city}
        onChange={(e) =>
          setForm({ ...form, city: e.target.value })
        }
      />

      <input
        placeholder="Country"
        value={form.country}
        onChange={(e) =>
          setForm({ ...form, country: e.target.value })
        }
      />

      <input
        placeholder="Image URL"
        value={form.image}
        onChange={(e) =>
          setForm({ ...form, image: e.target.value })
        }
      />

      <input
        placeholder="Price per Guest"
        value={form.price_per_guest}
        onChange={(e) =>
          setForm({ ...form, price_per_guest: e.target.value })
        }
      />

      <input
        placeholder="Locations Count"
        value={form.number_of_locations}
        onChange={(e) =>
          setForm({
            ...form,
            number_of_locations: e.target.value,
          })
        }
      />

      <button type="submit">Add</button>
    </form>
  );
}
