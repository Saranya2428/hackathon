import { useState } from "react";
import TicketList from "./Pages/TicketList";
import CreateTicket from "./Pages/CreateTicket";

export default function App() {
  const [tickets, setTickets] = useState([]);
  const [page, setPage] = useState("list");
  const [selectedTicket, setSelectedTicket] = useState(null);

  // ➕ Add Ticket
  function addTicket(ticket) {
    setTickets(prev => [
      ...prev,
      { ...ticket, id: Date.now(), status: "open" }
    ]);
    setPage("list");
  }

  // ❌ Delete Ticket
  function deleteTicket(id) {
    setTickets(prev => prev.filter(t => t.id !== id));
  }

  // 🔄 Toggle Status
  function toggleStatus(id) {
    setTickets(prev =>
      prev.map(t =>
        t.id === id
          ? {
              ...t,
              status: t.status === "open" ? "closed" : "open"
            }
          : t
      )
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Support Ticket Portal</h1>

      <button onClick={() => setPage("list")}>View Tickets</button>
      <button onClick={() => setPage("create")}>Create Ticket</button>

      {page === "list" && (
        <TicketList
          tickets={tickets}
          deleteTicket={deleteTicket}
          toggleStatus={toggleStatus}
        />
      )}

      {page === "create" && (
        <CreateTicket addTicket={addTicket} />
      )}
    </div>
  );
}