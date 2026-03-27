import { useState } from "react";

export default function TicketForm({ onSubmit }) {

  const [form, setForm] = useState({
    title: "",
    description: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.title || !form.description) {
      alert("All fields required");
      return;
    }

    onSubmit(form);

    setForm({
      title: "",
      description: ""
    });
  }

  return (
    <form onSubmit={handleSubmit}>

      <input
        name="title"
        placeholder="Ticket Title"
        value={form.title}
        onChange={handleChange}
      />

      <br /><br />

      <textarea
        name="description"
        placeholder="Ticket Description"
        value={form.description}
        onChange={handleChange}
      />

      <br /><br />

      <button type="submit">Submit Ticket</button>

    </form>
  );
}